
import React from "react";
import { Card, CardHeader, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Link } from "react-router-dom";

const NoBusinessesState = () => (
  <div className="h-[70vh] flex items-center justify-center p-4">
    <Card className="w-full max-w-md bg-gradient-to-br from-background to-muted/50 shadow-md">
      <CardHeader className="text-center">
        <CardTitle className="text-xl">لا يوجد أعمال تجارية</CardTitle>
        <CardDescription>
          لا يمكنك إضافة معلمات حسابية حتى تقوم بإنشاء نشاط تجاري أولاً
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-4">
        <p className="text-center text-muted-foreground text-sm">
          قم بإنشاء نشاط تجاري جديد للبدء في تحليل معلماته وتحقيق أقصى استفادة من التطبيق
        </p>
        <Button asChild size="lg" className="group w-full md:w-auto animate-pulse">
          <Link to="/dashboard/new-business" className="flex items-center gap-2">
            <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform duration-300" />
            إنشاء نشاط تجاري
          </Link>
        </Button>
      </CardContent>
    </Card>
  </div>
);

export default NoBusinessesState;
