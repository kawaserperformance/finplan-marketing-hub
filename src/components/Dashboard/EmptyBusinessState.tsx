
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const EmptyBusinessState: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>لا يوجد أعمال</CardTitle>
        <CardDescription>
          قم بإضافة نشاط تجاري جديد للبدء في تحليله
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button asChild>
          <Link to="/dashboard/new-business">
            <PlusCircle className="ml-2 h-4 w-4" /> إضافة نشاط تجاري جديد
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
};

export default EmptyBusinessState;
