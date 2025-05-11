import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { PetType } from "@/types";
import { usePet } from "@/contexts/PetContext";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import PetIcon from "@/components/PetIcon";
import { CalendarIcon, PawPrint } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const NewPetPage = () => {
  const navigate = useNavigate();
  const { addPet } = usePet();
  
  const [name, setName] = useState("");
  const [type, setType] = useState<PetType>("dog");
  const [breed, setBreed] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState<Date | undefined>(undefined);
  const [microchipNumber, setMicrochipNumber] = useState("");
  const [insuranceProvider, setInsuranceProvider] = useState("");
  const [insurancePolicyNumber, setInsurancePolicyNumber] = useState("");
  const [notes, setNotes] = useState("");
  const [dietNotes, setDietNotes] = useState("");
  const [behaviorNotes, setBehaviorNotes] = useState("");
  const [careInstructions, setCareInstructions] = useState("");
  const [age, setAge] = useState<number | undefined>(undefined);
  const [weight, setWeight] = useState<number | undefined>(undefined);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name) {
      toast({
        title: "Missing information",
        description: "Please provide a name for your pet",
        variant: "destructive"
      });
      return;
    }
    
    addPet({
      name,
      type,
      breed: breed || undefined,
      dateOfBirth,
      microchipNumber: microchipNumber || undefined,
      insuranceProvider: insuranceProvider || undefined,
      insurancePolicyNumber: insurancePolicyNumber || undefined,
      notes: notes || undefined,
      dietNotes: dietNotes || undefined,
      behaviorNotes: behaviorNotes || undefined,
      careInstructions: careInstructions || undefined,
      weight,
    });
    
    toast({
      title: "Pet added",
      description: `${name} has been added to your pets`
    });
    
    navigate("/pets");
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={() => navigate("/pets")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-2xl font-bold">Add New Pet</h1>
      </div>
      
      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle className="flex items-center">
              <div className="bg-primary/10 p-2 rounded-full mr-2">
                <PetIcon petType={type} size={18} className="text-primary" />
              </div>
              <span>{name || "New Pet"}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Pet Name *</Label>
              <Input 
                id="name" 
                placeholder="e.g., Buddy, Whiskers"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="type">Pet Type</Label>
              <Select value={type} onValueChange={(value) => setType(value as PetType)}>
                <SelectTrigger id="type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dog">Dog</SelectItem>
                  <SelectItem value="cat">Cat</SelectItem>
                  <SelectItem value="bird">Bird</SelectItem>
                  <SelectItem value="fish">Fish</SelectItem>
                  <SelectItem value="rabbit">Rabbit</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="breed">Breed (Optional)</Label>
              <Input 
                id="breed" 
                placeholder="e.g., Labrador, Persian"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">Date of Birth (Optional)</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className="w-[240px] pl-3 text-left font-normal"
                  >
                    {dateOfBirth ? (
                      format(dateOfBirth, "PPP")
                    ) : (
                      <span>Pick a date</span>
                    )}
                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={dateOfBirth}
                    onSelect={(date) => setDateOfBirth(date)}
                    disabled={(date) =>
                      date > new Date() || date < new Date("1900-01-01")
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="microchipNumber">Microchip Number (Optional)</Label>
              <Input 
                id="microchipNumber" 
                placeholder="Enter microchip number"
                value={microchipNumber}
                onChange={(e) => setMicrochipNumber(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="insuranceProvider">Insurance Provider (Optional)</Label>
              <Input 
                id="insuranceProvider" 
                placeholder="Enter insurance provider name"
                value={insuranceProvider}
                onChange={(e) => setInsuranceProvider(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="insurancePolicyNumber">Insurance Policy Number (Optional)</Label>
              <Input 
                id="insurancePolicyNumber" 
                placeholder="Enter policy number"
                value={insurancePolicyNumber}
                onChange={(e) => setInsurancePolicyNumber(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="notes">General Notes (Optional)</Label>
              <Textarea 
                id="notes" 
                placeholder="Any general notes about your pet"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="dietNotes">Diet Notes (Optional)</Label>
              <Textarea 
                id="dietNotes" 
                placeholder="Specific notes about diet or feeding"
                value={dietNotes}
                onChange={(e) => setDietNotes(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="behaviorNotes">Behavior Notes (Optional)</Label>
              <Textarea 
                id="behaviorNotes" 
                placeholder="Notes about behavior, triggers, training, etc."
                value={behaviorNotes}
                onChange={(e) => setBehaviorNotes(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="careInstructions">Care Instructions (Optional)</Label>
              <Textarea 
                id="careInstructions" 
                placeholder="Specific care instructions (e.g., grooming, exercise)"
                value={careInstructions}
                onChange={(e) => setCareInstructions(e.target.value)}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age in Years (Optional)</Label>
                <Input 
                  id="age" 
                  type="number"
                  placeholder="e.g., 3"
                  value={age === undefined ? "" : age}
                  onChange={(e) => setAge(e.target.value ? Number(e.target.value) : undefined)}
                  min="0"
                  step="0.1"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="weight">Weight in kg (Optional)</Label>
                <Input 
                  id="weight" 
                  type="number"
                  placeholder="e.g., 12.5"
                  value={weight === undefined ? "" : weight}
                  onChange={(e) => setWeight(e.target.value ? Number(e.target.value) : undefined)}
                  min="0"
                  step="0.1"
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => navigate("/pets")}>
              Cancel
            </Button>
            <Button type="submit" className="bg-pet-orange hover:bg-pet-orange/90">
              Save Pet
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};

export default NewPetPage;
