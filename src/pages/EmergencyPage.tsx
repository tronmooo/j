import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MapPin } from "lucide-react";

// --- Mock Data ---
// In a real app, fetch this based on user location via an API
const mockEmergencyContacts = [
  {
    id: 'evc1',
    name: 'City Animal Emergency Center',
    address: '123 Critical Care Ave, Metropolis, CA 90210',
    phone: '555-123-4567',
    notes: 'Open 24/7. Specializes in urgent care.'
  },
  {
    id: 'evc2',
    name: 'Valley Veterinary Emergency Hospital',
    address: '456 Life Saving Blvd, River City, CA 91000',
    phone: '555-987-6543',
    notes: 'Handles critical cases and surgeries overnight.'
  },
  {
    id: 'evc3',
    name: 'Coastal Pet ER',
    address: '789 Ocean View Rd, Seaside Town, CA 92000',
    phone: '555-111-2222',
    notes: 'Weekend and holiday emergency services available.'
  }
];
// -----------------

// Helper to create Google Maps link
const getDirectionsLink = (address: string) => {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
};

export default function EmergencyPage() {
  return (
    <div className="container mx-auto py-8">
      <Card className="mb-8 bg-destructive/10 border-destructive">
        <CardHeader>
          <CardTitle className="text-destructive flex items-center">
             <Phone className="mr-2 h-6 w-6" /> Important Notice
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-destructive">
            If you believe your pet is experiencing a medical emergency, please call one of the listed emergency clinics immediately or head directly to the nearest facility. Do not delay care.
          </p>
        </CardContent>
      </Card>

      <h2 className="text-2xl font-semibold mb-6">Local Emergency Veterinary Clinics</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockEmergencyContacts.map((contact) => (
          <Card key={contact.id}>
            <CardHeader>
              <CardTitle>{contact.name}</CardTitle>
              <CardDescription>{contact.notes}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 mt-1 text-muted-foreground flex-shrink-0" />
                <span>{contact.address}</span>
              </div>
              <div className="flex items-center space-x-2">
                 <Phone className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                 <a href={`tel:${contact.phone}`} className="text-primary hover:underline">
                    {contact.phone}
                 </a>
               </div>
              <div className="flex space-x-2 pt-2">
                 <Button asChild variant="outline" size="sm">
                    <a href={`tel:${contact.phone}`}>
                      <Phone className="mr-2 h-4 w-4" /> Call Now
                    </a>
                  </Button>
                  <Button asChild variant="default" size="sm">
                    <a href={getDirectionsLink(contact.address)} target="_blank" rel="noopener noreferrer">
                      <MapPin className="mr-2 h-4 w-4" /> Get Directions
                    </a>
                 </Button>
               </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        *Note: This is mock data. In a future version, this page would display verified emergency clinics near your current location.
      </p>

      {/* Placeholder for Lost Pet Alert Feature */}
      <Card className="mt-10 border-dashed">
          <CardHeader>
              <CardTitle>Lost Pet Alert (Coming Soon)</CardTitle>
              <CardDescription>A feature to quickly create and share lost pet alerts is planned for a future update.</CardDescription>
          </CardHeader>
          <CardContent>
              <p className="text-muted-foreground">
                  This will allow you to enter your pet's details, last known location, and a photo to generate an alert you can share.
              </p>
          </CardContent>
      </Card>
    </div>
  );
}
