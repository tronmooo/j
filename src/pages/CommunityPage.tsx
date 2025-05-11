import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Search, Filter, MessageSquare, BookOpen, Info, Plus } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import ForumCard from "@/components/ForumCard";
import ArticleCard from "@/components/ArticleCard";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import NewDiscussionForm from "@/components/NewDiscussionForm";
import { Badge } from "@/components/ui/badge";
import { Clock } from "lucide-react";
import { format } from 'date-fns';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"; // For filters
import { FileText, HelpCircle } from 'lucide-react'; // Icons for type

// Demo data for forums
const forumDiscussions = [
  {
    id: "1",
    title: "What's the best food for a senior Labrador?",
    content: "My 10-year-old Lab has been showing less interest in his regular food lately. Any recommendations for senior dog food brands that are both nutritious and appetizing?",
    author: {
      name: "DogLover22",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    createdAt: new Date("2025-04-02"),
    replies: 24,
    likes: 15,
    isExpert: false,
  },
  {
    id: "2",
    title: "Dealing with separation anxiety post-pandemic",
    content: "Since returning to the office, my dog has been showing signs of separation anxiety. She's destroying furniture and barking excessively. I've tried leaving the TV on and giving her toys, but nothing seems to help. Any advice from other pet owners who've dealt with this?",
    author: {
      name: "Dr. Emily Watson",
      avatar: "https://i.pravatar.cc/150?img=2",
    },
    createdAt: new Date("2025-04-05"),
    replies: 42,
    likes: 35,
    isExpert: true,
  },
  {
    id: "3",
    title: "Cat suddenly refusing to use litter box",
    content: "My 3-year-old cat has suddenly stopped using her litter box. I haven't changed the litter brand and the box is clean. She's using random spots around the house instead. No changes in diet or environment. What could be causing this?",
    author: {
      name: "CatMom123",
      avatar: "https://i.pravatar.cc/150?img=3",
    },
    createdAt: new Date("2025-04-10"),
    replies: 18,
    likes: 9,
    isExpert: false,
  },
];

// Demo data for articles
interface ArticleCardProps {
  id: string;
  title: string;
  summary: string;
  image: string;
  type: 'article' | 'quiz'; // Add content type
  tags: string[];
  readTime: number; // Or maybe 'difficulty' for quiz?
  date: Date;
}

const articles: ArticleCardProps[] = [
  {
    id: "1",
    type: "article",
    title: "5 Essential Tips for Grooming Your Long-Haired Dog",
    summary: "Keeping your long-haired dog's coat healthy and tangle-free requires regular grooming. Learn the essential tools and techniques...",
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    tags: ["Grooming", "Dogs", "Care Tips"],
    readTime: 5,
    date: new Date("2025-04-05"),
  },
  {
    id: "2",
    type: "article",
    title: "Decoding Your Cat's Behavior: What Their Meows Mean",
    summary: "Cats communicate in various ways, and their meows can tell you a lot. Understand the common types of meows and what they might signify...",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    tags: ["Cats", "Behavior", "Understanding"],
    readTime: 7,
    date: new Date("2025-03-28"),
  },
  {
    id: "3",
    type: "article",
    title: "Annual Vet Checkups: Why They Are Crucial for Your Pet",
    summary: "Preventative care is key to a long and healthy life for your pet. Discover why annual veterinary checkups are so important...",
    image: "https://images.unsplash.com/photo-1628009368231-4e342f63d929?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    tags: ["Health", "Veterinary", "Preventive Care"],
    readTime: 6,
    date: new Date("2025-04-12"),
  },
  {
    id: "q1",
    type: "quiz",
    title: "Quiz: Common Household Hazards for Pets",
    summary: "Test your knowledge about everyday items that could be dangerous for your furry friends. Are you keeping your home safe?",
    image: "https://images.unsplash.com/photo-1583511655826-05700d52f4d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80", // Placeholder image
    tags: ["Safety", "Quiz", "Home"],
    readTime: 3, // Representing estimated time/difficulty
    date: new Date("2025-04-10"),
  },
];

const CommunityPage = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("forums");
  const [isNewPostDialogOpen, setIsNewPostDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
      <Alert className="bg-blue-50 border-blue-200 text-blue-800">
        <Info className="h-4 w-4 !text-blue-800" />
        <AlertTitle>Community Guidelines & Privacy</AlertTitle>
        <AlertDescription>
          Welcome! This space is for connecting with fellow pet owners. Please be respectful, share responsibly, and remember that participation is optional. Your privacy is important; manage your sharing settings accordingly (feature coming soon).
        </AlertDescription>
      </Alert>

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Community & Support</h1>
      </div>

      <Tabs defaultValue="forums" onValueChange={setActiveTab}>
        <div className="flex justify-between items-center mb-4">
          <TabsList>
            <TabsTrigger value="forums" className="flex items-center">
              <MessageSquare className="mr-2 h-4 w-4" />
              Forums
            </TabsTrigger>
            <TabsTrigger value="articles" className="flex items-center">
              <BookOpen className="mr-2 h-4 w-4" />
              Articles & Tips
            </TabsTrigger>
          </TabsList>

          {activeTab === "forums" && (
            <Dialog open={isNewPostDialogOpen} onOpenChange={setIsNewPostDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  New Discussion
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                  <DialogTitle>Start a New Discussion</DialogTitle>
                  <DialogDescription>
                    Share your questions or insights with the community. Please be respectful.
                  </DialogDescription>
                </DialogHeader>
                <NewDiscussionForm onFormSubmit={() => setIsNewPostDialogOpen(false)} />
              </DialogContent>
            </Dialog>
          )}
        </div>

        <div className="flex items-center gap-2 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={activeTab === "forums" ? "Search discussions..." : "Search articles..."}
              className="pl-9"
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>

        <TabsContent value="forums">
          <div className="space-y-4 pt-4">
            {forumDiscussions.map((discussion) => (
              <ForumCard key={discussion.id} {...discussion} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="articles">
          {/* Placeholder Filters */}
          <div className="flex flex-wrap gap-2 mb-4 pt-4 border-b pb-4">
            <Select onValueChange={(value) => console.log('Filter Pet Type:', value)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by Pet Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Pet Types</SelectItem>
                <SelectItem value="dog">Dog</SelectItem>
                <SelectItem value="cat">Cat</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            <Select onValueChange={(value) => console.log('Filter Age:', value)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by Age" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Ages</SelectItem>
                <SelectItem value="puppy_kitten">Puppy / Kitten</SelectItem>
                <SelectItem value="adult">Adult</SelectItem>
                <SelectItem value="senior">Senior</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">Apply Filters</Button> { /* Placeholder action */}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4"> {/* Add padding-top */}
            {articles.map((article) => (
              <ArticleCard key={article.id} {...article} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CommunityPage;
