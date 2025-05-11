import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";
import { format } from 'date-fns';
import { Clock } from "lucide-react";
import { FileText, HelpCircle } from 'lucide-react'; // Add icons
import { useToast } from "@/components/ui/use-toast"; // Add useToast

interface ArticleCardProps {
  id: string;
  title: string;
  summary: string;
  image: string;
  type: 'article' | 'quiz';
  tags: string[];
  readTime: number;
  date: Date;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ id, title, summary, image, type, tags, readTime, date }) => {
  const { toast } = useToast();

  const handleActionClick = () => {
    const action = type === 'quiz' ? 'Take Quiz' : 'Read Article';
    toast({
      title: `Action: ${action} (Simulated)`,
      description: `You clicked '${action}' for "${title.substring(0, 30)}...". Feature coming soon!`,
      duration: 2000,
    });
  };

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-md mb-6 flex flex-col">
      <div className="relative">
        <AspectRatio ratio={16 / 9}>
          <img src={image} alt={title} className="object-cover w-full h-full" />
        </AspectRatio>
        {/* Optional: Add type badge on image */}
        <Badge variant={type === 'quiz' ? "default" : "secondary"} className="absolute top-2 right-2">
          {type === 'quiz' ? <HelpCircle className="h-3 w-3 mr-1" /> : <FileText className="h-3 w-3 mr-1" />} 
          {type === 'quiz' ? 'Quiz' : 'Article'}
        </Badge>
      </div>
      <CardHeader className="pb-2 flex-grow">
        <div className="flex flex-wrap gap-1 mb-3">
          {tags.map((tag, i) => (
            <Badge key={i} variant="outline" className="text-xs font-normal">{tag}</Badge>
          ))}
        </div>
        <CardTitle className="text-lg line-clamp-2 flex-grow">{title}</CardTitle>
        <div className="flex items-center text-xs text-muted-foreground pt-1">
          <span>{format(date, 'MMM d, yyyy')}</span>
          <span className="mx-2">•</span>
          <span>{readTime} min {type === 'quiz' ? 'est.' : 'read'}</span>
        </div>
      </CardHeader>
      <CardContent className="pb-4 flex-grow">
        <CardDescription className="text-sm text-foreground line-clamp-3">
          {summary}
        </CardDescription>
      </CardContent>
      <CardFooter className="flex justify-between items-center text-sm text-muted-foreground pt-3 border-t bg-muted/30 p-3">
        {/* Read time/date moved to header */}
        <div></div> {/* Empty div for spacing */}
        <Button variant="outline" size="sm" onClick={handleActionClick}>
          {type === 'quiz' ? <HelpCircle className="h-4 w-4 mr-2" /> : <FileText className="h-4 w-4 mr-2" />} 
          {type === 'quiz' ? 'Take Quiz' : 'Read Article'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ArticleCard;
