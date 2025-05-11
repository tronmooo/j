import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PlusCircle } from "lucide-react";
import { useBehaviorStore } from "@/store/behaviorStore";
import { usePetStore } from "@/store/petStore";
import { format } from 'date-fns';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Edit, Trash2 } from "lucide-react"; // Import icons
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"; // Import AlertDialog
import { useToast } from "@/components/ui/use-toast"; // Import useToast

export default function BehaviorPage() {
  const navigate = useNavigate();
  const { behaviorLogs, deleteBehaviorLog } = useBehaviorStore(); // Get delete function
  const pets = usePetStore((state) => state.pets);
  const [selectedPetId, setSelectedPetId] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const { toast } = useToast(); // Get toast function

  // Create a map for quick pet lookup by ID
  const petMap = new Map(pets.map(pet => [pet.id, pet.name]));

  const formatDate = (date?: Date): string => {
    return date ? format(new Date(date), 'PPP p') : 'N/A'; // e.g., Jun 20th, 2023, 4:30 PM
  };

  // Filter logs based on selected pet
  const filteredLogs = behaviorLogs.filter(log => 
    selectedPetId === 'all' || log.petId === selectedPetId
  );

  // --- Calculate Insights (Behavior Frequency) ---
  const behaviorCounts = filteredLogs.reduce((acc, log) => {
    acc[log.behavior] = (acc[log.behavior] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Convert counts to array for sorting/display
  const insightEntries = Object.entries(behaviorCounts)
    .sort(([, countA], [, countB]) => countB - countA); // Sort by count descending
  // --------------------------------------------

  // Sort filtered logs based on sortOrder
  const sortedLogs = [...filteredLogs].sort((a, b) => {
    if (sortOrder === 'newest') {
      return b.dateTime.getTime() - a.dateTime.getTime();
    } else {
      return a.dateTime.getTime() - b.dateTime.getTime();
    }
  });

  const handleEdit = (logId: string) => {
    navigate(`/behavior/new`, { state: { logId } }); // Pass logId in state
  };

  const handleDeleteConfirm = (logId: string) => {
    deleteBehaviorLog(logId);
    toast({
      title: "Log Deleted",
      description: "The behavior log has been successfully deleted.",
    });
  };

  return (
    <div className="container mx-auto py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Behavioral Logs & Insights</h1>
        <Button onClick={() => navigate('/behavior/new')}>
          <PlusCircle className="mr-2 h-4 w-4" /> Log New Behavior
        </Button>
      </div>

      {/* --- Quick Insights Section --- */}
      {insightEntries.length > 0 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-lg font-medium">
              Quick Insights {selectedPetId !== 'all' ? `for ${petMap.get(selectedPetId)}` : '(All Pets)'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-semibold mb-2">Most Frequent Behaviors Logged:</p>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              {insightEntries.slice(0, 5).map(([behavior, count]) => ( // Show top 5
                <li key={behavior}>
                  {behavior}: {count} {count > 1 ? 'logs' : 'log'}
                </li>
              ))}
            </ul>
            {insightEntries.length === 0 && <p className="text-muted-foreground">No logs found for insights.</p>}
          </CardContent>
        </Card>
      )}
      {/* ----------------------------- */}

      {/* Filters Section */}
      <div className="mb-6 flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Label htmlFor="pet-filter">Filter by Pet:</Label>
          <Select value={selectedPetId} onValueChange={setSelectedPetId}>
            <SelectTrigger id="pet-filter" className="w-[180px]">
              <SelectValue placeholder="Select a pet" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Pets</SelectItem>
              {pets.map((pet) => (
                <SelectItem key={pet.id} value={pet.id}>
                  {pet.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {/* TODO: Add Date Range Filters Here */}
        {/* Sorting Controls */}
        <div className="flex items-center space-x-2 ml-auto"> {/* Position to the right */}
          <Label>Sort by Date:</Label>
          <Button 
            variant={sortOrder === 'newest' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setSortOrder('newest')}
          >
            Newest First
          </Button>
          <Button 
            variant={sortOrder === 'oldest' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setSortOrder('oldest')}
          >
            Oldest First
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Logged Behaviors</CardTitle>
        </CardHeader>
        <CardContent>
          {sortedLogs.length > 0 ? (
            <ScrollArea className="h-[60vh]">
              <div className="space-y-4 pr-4">
                {sortedLogs.map((log) => (
                  <div key={log.id} className="p-4 border rounded-md bg-muted/50 relative group">
                    {/* Edit/Delete Buttons - appear on hover */}
                    <div className="absolute top-2 right-2 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleEdit(log.id)} title="Edit log">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive" title="Delete log">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This action cannot be undone. This will permanently delete the behavior log for "{log.behavior}" on {formatDate(log.dateTime)}.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDeleteConfirm(log.id)} className="bg-destructive hover:bg-destructive/90">
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>

                    {/* Log details */}
                    <div className="flex justify-between items-start mb-1">
                      <p className="font-semibold text-md">{log.behavior}</p>
                      <p className="text-sm text-muted-foreground font-medium">
                        Pet: {petMap.get(log.petId) || 'Unknown Pet'}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium">Date:</span> {formatDate(log.dateTime)}
                    </p>
                    {log.trigger && (
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium">Trigger:</span> {log.trigger}
                      </p>
                    )}
                    {log.context && (
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium">Context:</span> {log.context}
                      </p>
                    )}
                    {log.intensity && (
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium">Intensity:</span> {log.intensity}/5
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          ) : (
            <p className="text-center text-muted-foreground py-4">
              No behavior logs have been recorded yet.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
