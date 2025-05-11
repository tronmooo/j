import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageSquare, ThumbsUp } from "lucide-react";
import { formatDistanceToNow } from 'date-fns';
import { useToast } from "@/components/ui/use-toast";

interface ForumCardProps {
  id: string;
  title: string;
  content: string;
  author: {
    name: string;
    avatar?: string;
  };
  createdAt: Date;
  replies: number;
  likes: number;
  isExpert?: boolean;
}

const ForumCard: React.FC<ForumCardProps> = ({ id, title, content, author, createdAt, replies, likes, isExpert }) => {
  const { toast } = useToast();

  const handleInteraction = (action: 'like' | 'reply') => {
    toast({
      title: `Action: ${action.charAt(0).toUpperCase() + action.slice(1)} (Simulated)`,
      description: `You clicked ${action} on post "${title.substring(0, 30)}...". Feature coming soon!`,
      duration: 2000,
    });
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar>
              <AvatarImage src={author.avatar} alt={author.name} />
              <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center">
                <span className="font-medium">{author.name}</span>
                {isExpert && (
                  <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full text-xs">
                    Expert
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                {createdAt.toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'short', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <CardTitle className="text-lg mb-2">{title}</CardTitle>
        <p className="text-sm text-muted-foreground line-clamp-3">{content.length > 150 ? content.substring(0, 150) + "..." : content}</p>
      </CardContent>
      <CardFooter className="flex justify-between items-center pt-4 border-t">
        <div className="flex items-center space-x-4 text-sm text-muted-foreground"> {/* Group stats/buttons */}
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary px-2" onClick={() => handleInteraction('like')}> 
            <ThumbsUp className="mr-1.5 h-4 w-4" /> {likes}
          </Button>
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary px-2" onClick={() => handleInteraction('reply')}>
            <MessageSquare className="mr-1.5 h-4 w-4" /> {replies}
          </Button>
        </div>
        {/* Maybe add a 'View Discussion' button later */}
        {/* <Button variant="outline" size="sm">View Discussion</Button> */}
      </CardFooter>
    </Card>
  );
};

export default ForumCard;
