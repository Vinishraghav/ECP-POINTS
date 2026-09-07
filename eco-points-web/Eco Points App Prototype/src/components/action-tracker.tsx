import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Camera, QrCode, MapPin, Plus, Upload } from "lucide-react";
import { toast } from "sonner@2.0.3";

const actionTypes = [
  { value: "waste-segregation", label: "Waste Segregation", points: 30, multiplier: "1x" },
  { value: "dry-waste", label: "Dry Waste Disposal", points: 30, multiplier: "1.5x" },
  { value: "tree-plantation", label: "Tree Plantation", points: 50, multiplier: "2x" },
  { value: "plastic-recycling", label: "Plastic Recycling", points: 25, multiplier: "1x" },
  { value: "composting", label: "Organic Composting", points: 20, multiplier: "1x" },
  { value: "cleanup-drive", label: "Cleanup Drive", points: 40, multiplier: "1x" },
];

export function ActionTracker() {
  const [selectedAction, setSelectedAction] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);

  const handleSubmitAction = () => {
    if (!selectedAction || !location || !description) {
      toast.error("Please fill in all required fields");
      return;
    }

    const action = actionTypes.find(a => a.value === selectedAction);
    if (action) {
      const finalPoints = Math.floor(action.points * parseFloat(action.multiplier.replace('x', '')));
      toast.success(`Action submitted! You'll earn ${finalPoints} eco points once verified.`);
      
      // Reset form
      setSelectedAction("");
      setLocation("");
      setDescription("");
      setPhoto(null);
    }
  };

  const handlePhotoCapture = () => {
    // Simulate photo capture
    setPhoto("https://images.unsplash.com/photo-1682309614473-1b006ce453c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHJlY3ljbGluZyUyMHdhc3RlJTIwc2VncmVnYXRpb258ZW58MXx8fHwxNzU3NTExMDg1fDA&ixlib=rb-4.1.0&q=80&w=300");
    toast.success("Photo captured!");
  };

  const selectedActionDetails = actionTypes.find(a => a.value === selectedAction);

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1>Track Eco Action</h1>
        <p className="text-muted-foreground">Log your sustainable activities to earn eco points</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Submit New Action
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Action Type Selection */}
          <div className="space-y-2">
            <Label htmlFor="action-type">Action Type *</Label>
            <Select value={selectedAction} onValueChange={setSelectedAction}>
              <SelectTrigger>
                <SelectValue placeholder="Select an eco action" />
              </SelectTrigger>
              <SelectContent>
                {actionTypes.map((action) => (
                  <SelectItem key={action.value} value={action.value}>
                    <div className="flex items-center justify-between w-full">
                      <span>{action.label}</span>
                      <div className="flex items-center gap-2 ml-4">
                        <Badge variant="outline" className="text-xs">
                          {action.points}pts
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          {action.multiplier}
                        </Badge>
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedActionDetails && (
              <p className="text-sm text-muted-foreground">
                Base points: {selectedActionDetails.points} × {selectedActionDetails.multiplier} = {Math.floor(selectedActionDetails.points * parseFloat(selectedActionDetails.multiplier.replace('x', '')))} points
              </p>
            )}
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location">Location *</Label>
            <div className="flex gap-2">
              <Input
                id="location"
                placeholder="Enter location or scan QR code"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
              <Button variant="outline" size="icon">
                <QrCode className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon">
                <MapPin className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              placeholder="Describe your eco action in detail..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-20"
            />
          </div>

          {/* Photo Evidence */}
          <div className="space-y-2">
            <Label>Photo Evidence</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
              {photo ? (
                <div className="space-y-4">
                  <ImageWithFallback
                    src={photo}
                    alt="Action evidence"
                    className="w-full h-40 object-cover rounded-lg"
                  />
                  <Button
                    variant="outline"
                    onClick={() => setPhoto(null)}
                    className="w-full"
                  >
                    Remove Photo
                  </Button>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <Camera className="w-12 h-12 text-gray-400 mx-auto" />
                  <div>
                    <p className="text-muted-foreground">Take a photo as evidence</p>
                    <p className="text-sm text-muted-foreground">This helps with verification</p>
                  </div>
                  <div className="flex gap-2 justify-center">
                    <Button variant="outline" onClick={handlePhotoCapture}>
                      <Camera className="w-4 h-4 mr-2" />
                      Take Photo
                    </Button>
                    <Button variant="outline">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <Button onClick={handleSubmitAction} className="w-full" size="lg">
            Submit for Verification
          </Button>
        </CardContent>
      </Card>

      {/* Recent Submissions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Submissions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { action: "Tree Plantation", status: "Verified", points: 100, time: "2 hours ago" },
              { action: "Dry Waste Segregation", status: "Pending", points: 45, time: "5 hours ago" },
              { action: "Plastic Recycling", status: "Verified", points: 25, time: "1 day ago" },
            ].map((submission, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div>
                  <p className="font-medium">{submission.action}</p>
                  <p className="text-sm text-muted-foreground">{submission.time}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge 
                    variant={submission.status === "Verified" ? "default" : "secondary"}
                    className={submission.status === "Verified" ? "bg-green-100 text-green-800" : ""}
                  >
                    {submission.status}
                  </Badge>
                  <span className="font-medium">+{submission.points}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}