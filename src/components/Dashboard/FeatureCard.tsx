
import { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  linkText?: string; // Added linkText
  linkHref?: string; // Added linkHref
}

const FeatureCard = ({ icon, title, description, linkText, linkHref }: FeatureCardProps) => {
  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <div className="rounded-full w-12 h-12 flex items-center justify-center bg-primary/10 text-primary mb-2">
          {icon}
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col h-full">
        <p className="text-muted-foreground mb-4">{description}</p>
        {linkText && linkHref && (
          <div className="mt-auto">
            <Button asChild variant="outline" className="w-full">
              <Link to={linkHref}>{linkText}</Link>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default FeatureCard;
