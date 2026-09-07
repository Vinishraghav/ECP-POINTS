import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { doc, getDoc, updateDoc, arrayUnion } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

export const generateCertificate = async (userId: string, userName: string, lessonTitle: string) => {
  const storage = getStorage();
  
  // Create a new PDF document
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([600, 400]);
  
  // Set up fonts
  const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
  
  // Add content to the PDF
  const { width, height } = page.getSize();
  
  // Title
  page.drawText('Certificate of Completion', {
    x: 50,
    y: height - 80,
    size: 30,
    font,
    color: rgb(0.1, 0.5, 0.1),
  });
  
  // User name
  page.drawText(`This certificate is awarded to ${userName}`, {
    x: 50,
    y: height - 150,
    size: 18,
    font: regularFont,
    color: rgb(0, 0, 0),
  });
  
  // Lesson completed
  page.drawText(`for completing the ${lessonTitle} lesson`, {
    x: 50,
    y: height - 200,
    size: 16,
    font: regularFont,
    color: rgb(0.3, 0.3, 0.3),
  });
  
  // Date
  const today = new Date();
  page.drawText(`Date: ${today.toLocaleDateString()}`, {
    x: 50,
    y: 100,
    size: 12,
    font: regularFont,
    color: rgb(0.5, 0.5, 0.5),
  });
  
  // Serialize the PDF
  const pdfBytes = await pdfDoc.save();
  
  // Create a blob from the PDF
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  
  // Upload to Firebase Storage
  const storageRef = ref(storage, `certificates/${userId}/${lessonTitle.toLowerCase().replace(/\s+/g, '-')}.pdf`);
  await uploadBytes(storageRef, blob);
  
  // Get the download URL
  const downloadURL = await getDownloadURL(storageRef);
  
  // Update user's certificates in Firestore
  const userRef = doc(db, 'users', userId);
  await updateDoc(userRef, {
    certificates: arrayUnion({
      lessonTitle,
      downloadURL,
      issuedAt: new Date().toISOString()
    })
  });
  
  return downloadURL;
};

export const checkAndGenerateCertificate = async (userId: string, userName: string) => {
  const userRef = doc(db, 'users', userId);
  const userSnap = await getDoc(userRef);
  
  if (!userSnap.exists()) return null;
  
  const userData = userSnap.data();
  const completedLessons = userData.lessonsCompleted || [];
  
  // Get all lessons to check if all are completed
  const lessonsSnap = await getDoc(doc(db, 'metadata', 'lessons'));
  const totalLessons = lessonsSnap.exists() ? lessonsSnap.data().count : 0;
  
  if (completedLessons.length >= totalLessons) {
    // Generate certificate for completing all lessons
    return await generateCertificate(
      userId,
      userName,
      'Eco Champion'
    );
  }
  
  return null;
};
