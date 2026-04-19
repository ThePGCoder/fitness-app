import { Card } from "~/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";

export default function Home() {
  return (
    <div class="p-4 max-w-6xl mx-auto">
      <div class="justify-center w-full flex py-4">Fitness App</div>
      <Card class="p-4 h-[calc(100lvh-100px)]">
        <Tabs defaultValue="sessions" class="w-full">
          <TabsList class="w-full">
            <TabsTrigger value="sessions" class="flex-1">
              Sessions
            </TabsTrigger>
            <TabsTrigger value="diet" class="flex-1">
              Diet
            </TabsTrigger>
            <TabsTrigger value="track" class="flex-1">
              Track
            </TabsTrigger>
          </TabsList>
          <TabsContent value="sessions">Sessions content here.</TabsContent>
          <TabsContent value="diet">Diet content here.</TabsContent>
          <TabsContent value="track">Track content here.</TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
