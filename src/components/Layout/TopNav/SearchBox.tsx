
import React, { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface SearchBoxProps {
  onSearch?: (term: string) => void;
}

const SearchBox: React.FC<SearchBoxProps> = ({ onSearch }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onSearch) {
      onSearch(e.target.value);
    }
  };

  return (
    <div className={`transition-all duration-300 ${isSearchOpen ? 'w-60' : 'w-10'}`}>
      <div className="relative">
        {isSearchOpen ? (
          <Input 
            placeholder="البحث..." 
            className="pr-9"
            autoFocus
            onChange={handleSearch}
            onBlur={() => setIsSearchOpen(false)}
          />
        ) : (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setIsSearchOpen(true)}
                  className="rounded-full hover:bg-muted transition-all duration-300"
                >
                  <Search className="h-5 w-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>بحث</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
        {isSearchOpen && (
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        )}
      </div>
    </div>
  );
};

export default SearchBox;
