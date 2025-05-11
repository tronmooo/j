import { useState, useEffect } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { usePetStore } from "@/store/petStore";
import { useBehaviorStore } from "@/store/behaviorStore";
import { useToast } from "@/components/ui/use-toast";
import { Calendar } from "@/components/ui/calendar";
import { format } from 'date-fns';
import { BehaviorLog } from "@/types";

const formSchema = z.object({
  petId: z.string({ required_error: "Please select a pet." }),
  dateTime: z.date({ required_error: "Please select a date and time." }),
  behavior: z.string().min(1, { message: "Behavior description is required." }),
  trigger: z.string().optional(),
  context: z.string().optional(),
  intensity: z.coerce.number().min(1).max(5).optional(), // Coerce string from radio to number
});

/* This type is just for internal form state, onSubmit uses the imported BehaviorLog */
type FormSchemaType = z.infer<typeof formSchema>;

export default function NewBehaviorLogPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const navigate = useNavigate();
  const location = useLocation(); // Get location object
  const { petId: petIdFromParams } = useParams<{ petId?: string }>();
  const pets = usePetStore((state) => state.pets);
  const { addBehaviorLog, updateBehaviorLog, getBehaviorLogById } = useBehaviorStore(); // Get store functions
  const { toast } = useToast();

  const logIdToEdit = location.state?.logId as string | undefined; // Get logId from state
  const [mode, setMode] = useState<'add' | 'edit'>(logIdToEdit ? 'edit' : 'add');

  const form = useForm<FormSchemaType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      petId: "", // Will be set in useEffect if needed
      dateTime: new Date(), // Default to now
      behavior: "",
      trigger: "",
      context: "",
    },
  });

  // Effect to fetch data and reset form in edit mode or set default petId
  useEffect(() => {
    if (mode === 'edit' && logIdToEdit) {
      const logToEdit = getBehaviorLogById(logIdToEdit);
      if (logToEdit) {
        form.reset({
          petId: logToEdit.petId,
          dateTime: logToEdit.dateTime,
          behavior: logToEdit.behavior,
          trigger: logToEdit.trigger || '',
          context: logToEdit.context || '',
          intensity: logToEdit.intensity || 3,
        });
      } else {
        toast({ title: "Error", description: "Log not found for editing.", variant: "destructive" });
        navigate('/behavior', { replace: true }); // Go back if log not found
      }
    } else if (mode === 'add' && petIdFromParams) {
      // Only set default petId if adding and it came from params
      form.reset({ ...form.getValues(), petId: petIdFromParams });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, logIdToEdit, getBehaviorLogById, form, navigate, petIdFromParams, toast]); // Add deps

  const onSubmit = (values: FormSchemaType) => {
    // Construct the data object explicitly to match the expected type
    const newLogData: Omit<BehaviorLog, 'id'> = {
      petId: values.petId,         // Zod guarantees this is a string
      dateTime: values.dateTime,   // Zod guarantees this is a Date
      behavior: values.behavior,   // Zod guarantees this is a string
      trigger: values.trigger,     // Optional
      context: values.context,     // Optional
      // Cast validated number to the specific union type required by BehaviorLog
      intensity: values.intensity as (1 | 2 | 3 | 4 | 5) | undefined,
    };

    try {
      if (mode === 'edit' && logIdToEdit) {
        updateBehaviorLog(logIdToEdit, newLogData);
        toast({
          title: "Log Updated",
          description: `Behavior log for ${values.behavior} has been updated.`,
        });
      } else {
        addBehaviorLog(newLogData); // Pass the explicitly typed object
        toast({
          title: "Log Added",
          description: "The behavior observation has been logged successfully.",
        });
      }
      navigate('/behavior'); // Navigate back to the main behavior page
    } catch (error) {
      console.error("Failed to save behavior log:", error);
      toast({
        title: "Error",
        description: "Failed to log behavior. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="container mx-auto py-6 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>{mode === 'edit' ? 'Edit Behavior Log' : 'Log New Pet Behavior'}</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Pet Selection */}
              <FormField
                control={form.control}
                name="petId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pet</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select the pet" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {pets.map((pet) => (
                          <SelectItem key={pet.id} value={pet.id}>
                            {pet.name} ({pet.type})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Date & Time - Simple Date for now */}
              <FormField
                control={form.control}
                name="dateTime"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Date Observed</FormLabel>
                    {/* TODO: Add Time selection - for now just date */}
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) => date > new Date() || date < new Date("2000-01-01")}
                      initialFocus
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Behavior */}
              <FormField
                control={form.control}
                name="behavior"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Behavior Observed</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Excessive barking, Scratching furniture" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Trigger (Optional) */}
              <FormField
                control={form.control}
                name="trigger"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Potential Trigger (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Loud noise, Left alone, Stranger approached" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Context (Optional) */}
              <FormField
                control={form.control}
                name="context"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Context / Notes (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Describe the situation in more detail..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Intensity (Optional) */}
              <FormField
                control={form.control}
                name="intensity"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Intensity (Optional, 1=Mild, 5=Severe)</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value?.toString()} // Convert number to string for RadioGroup
                        className="flex flex-row space-x-4"
                      >
                        {[1, 2, 3, 4, 5].map((intensity) => (
                          <FormItem key={intensity} className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value={intensity.toString()} />
                            </FormControl>
                            <FormLabel className="font-normal">{intensity}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Saving...' : (mode === 'edit' ? 'Save Changes' : 'Log Behavior')}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
