import { AppAreaChart } from "@/components/AppAreaChart";
import { AppBarChart } from "@/components/AppBarChart";
import { AppPieChart } from "@/components/AppPieChart";
import CardList from "@/components/CardList";
import TodoList from "@/components/TodoList";

export default function Home() {
  return (
    <main className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-4 p-4">
      <div className="lg:col-span-2 xl:col-span-1 2xl:col-span-2 bg-primary-foreground p-2 rounded-lg shadow">
        <h2 className="text-lg font-medium mb-6">Total Revenue</h2>
        <AppBarChart />
      </div>
      <div className="bg-primary-foreground p-2 rounded-lg shadow">
        <h2 className="text-lg font-medium mb-6">Latest Transactions</h2>
        <CardList title="latest Transactions" />
      </div>
      <div className="bg-primary-foreground p-2 rounded-lg shadow">
        <h2 className="text-lg font-medium mb-6">Browser Usage</h2>
        <AppPieChart /> 
      </div>
      <div className="bg-primary-foreground p-2 rounded-lg shadow">
        <h2 className="text-lg font-medium mb-6">Todo List</h2>
        <TodoList />
      </div>
      <div className="lg:col-span-2 xl:col-span-1 2xl:col-span-2 bg-primary-foreground p-2 rounded-lg shadow">
        <h2 className="text-lg font-medium mb-6">Total Visitors</h2>
        <AppAreaChart />
      </div>
      <div className="bg-primary-foreground p-2 rounded-lg shadow">
        <h2 className="text-lg font-medium mb-6">Popular Content</h2>
        <CardList title="Popular Content" />
      </div>
    </main>
  );
}
