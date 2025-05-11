import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { DialogFooter, DialogClose } from "@/components/ui/dialog"; // Import Dialog parts if needed inside form

const formSchema = z.object({
  title: z.string().min(5, { message: "Title must be at least 5 characters." }).max(150),
  content: z.string().min(10, { message: "Content must be at least 10 characters." }).max(5000),
});

interface NewDiscussionFormProps {
  onFormSubmit?: () => void; // Optional callback when submitted
}

export default function NewDiscussionForm({ onFormSubmit }: NewDiscussionFormProps) {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      content: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log("Simulating post submission:", values);
    // In a real app, you'd call an API here
    toast({
      title: "Post Submitted (Simulated)",
      description: "Your discussion topic has been submitted.",
    });
    form.reset(); // Clear the form
    if (onFormSubmit) {
        onFormSubmit(); // Call callback (e.g., to close dialog)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Discussion Title</FormLabel>
              <FormControl>
                <Input placeholder="Enter a clear and concise title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Discussion Content</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Share details, ask questions..."
                  className="resize-y min-h-[150px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <DialogFooter>
             {/* Optional: Add a Cancel button if needed inside the form */}
             {/* <DialogClose asChild>
                 <Button type="button" variant="outline">Cancel</Button>
             </DialogClose> */}
             <Button type="submit" disabled={form.formState.isSubmitting}>
                 {form.formState.isSubmitting ? 'Submitting...' : 'Submit Discussion'}
            </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}
