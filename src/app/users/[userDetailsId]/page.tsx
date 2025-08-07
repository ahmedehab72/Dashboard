"use client";

import { AppLineChart } from "@/components/AppLineChart";
import CardList from "@/components/CardList";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import UserBadges from "@/components/UserBadges";
import UserInformation from "@/components/UserInformation";
import { RootState } from "@/store";
import Image from "next/image";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

interface User {
  id: number;
  username: string;
  email: string;
  phone: string;
  location: string;
  role: string;
  description: string;
  img: string;
}

const SingleUserPage = () => {
  // take userId from the URL params
  const { userDetailsId } = useParams();
  const [userData, setUserData] = useState<User | null>(null);
  const dataUsers: User[] = useSelector((state: RootState) => state.users);


  useEffect(() => {
    // If userId is not provided, set userData to null
    if (!userDetailsId) {
      setUserData(null);
    } else {
      // Find the user with the given userId
      const user = dataUsers.find(
        (user) => user.id.toString() === userDetailsId
      );
      setUserData(user || null);
    }
  }, [userDetailsId, dataUsers]);


  if (!userDetailsId || !userData) {
    return <div className="p-4">User not found</div>;
  }

  return (
    <div className="p-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">Dashboard</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>

          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/users">Users</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{userDetailsId}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid grid-row-2 gap-4 mt-4">
        <div className="row-span-1 grid grid-cols-3 gap-4">
          <div className="col-span-3 lg:col-span-1 bg-primary-foreground p-4 rounded-lg shadow">
            <h1 className="text-lg font-semibold">User Badges</h1>
            <UserBadges />
          </div>

          <div className="col-span-3 lg:col-span-2  bg-primary-foreground p-4 rounded-lg shadow">
            <div className="flex items-center p-2">
              <Image
                src={"/logo.png"}
                alt="logo"
                width={40}
                height={60}
                className="rounded-full mr-4"
              />
              <h3 className="text-lg font-semibold">{userData.username}</h3>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              {userData.description}
            </p>
          </div>
        </div>

        <div className="row-span-1">
          <div className="row-span-1 grid grid-cols-3 gap-4">
            <div className="col-span-3 lg:col-span-1 bg-primary-foreground p-4 rounded-lg shadow">
              <UserInformation userData={userData}/>
            </div>
            <div className="col-span-3 lg:col-span-2 row-span-2 bg-primary-foreground p-4 rounded-lg shadow">
              <h1 className="text-lg font-semibold">User Activity</h1>
              <AppLineChart />
            </div>
            <div className=" col-span-3 lg:col-span-1 bg-primary-foreground p-4 rounded-lg shadow">
              <CardList title="Recent Transaction" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleUserPage;
