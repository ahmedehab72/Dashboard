"use client";

import Image from "next/image";
import Link from "next/link";
import { RootState } from "@/store";
import { useSelector } from "react-redux";
import { useState } from "react";
import { Button } from "./ui/button";
import { BetweenHorizontalEnd, Table } from "lucide-react";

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

const SingleUser = () => {
  const dataUsers: User[] = useSelector((state: RootState) => state.users);
  const [gridDesign, setGridDesign] = useState(false);
  return (
    <>
      <div className="flex justify-end m-4">
        <Button
          onClick={() => setGridDesign(false)}
          className="px-4 py-2  dark:text-white text-black bg-transparent hover:bg-transparent"
        >
          <BetweenHorizontalEnd />
        </Button>
        <Button
          onClick={() => setGridDesign(true)}
          className="px-4 py-2 dark:text-white text-black bg-transparent hover:bg-transparent"
        >
          <Table />
        </Button>
      </div>
      <div
        className={`grid  gap-4 ${
          gridDesign
            ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
            : "grid-cols-1"
        }`}
      >
        {dataUsers.map((user) => (
          <Link key={user.id} href={`/users/${user.id}`}>
            <div className="bg-primary-foreground rounded-lg shadow-md p-4 cursor-pointer hover:scale-[102%] transition-transform duration-200 my-4">
              <div className="flex items-center p-2">
                <Image
                  src={user.img}
                  alt={`${user.username}`}
                  width={40}
                  height={60}
                  className="rounded-full mr-4"
                />
                <h3 className="text-lg font-semibold">{user.username}</h3>
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {user.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
};

export default SingleUser;

// //   return (
//     <>
//       {dataUsers.map((user) => (
//         <Link key={user.id} href={`/users/${user.id}`}>
//           <div className="bg-primary-foreground rounded-lg shadow-md p-4 cursor-pointer hover:scale-[102%] transition-transform duration-200 my-4">
//             <div className="flex items-center p-2">
//               <Image
//                 src={user.img}
//                 alt={`${user.username}`}
//                 width={40}
//                 height={60}
//                 className="rounded-full mr-4"
//               />
//               <h3 className="text-lg font-semibold">{user.username}</h3>
//             </div>
//             <p className="text-sm text-muted-foreground mt-1">
//               {user.description}
//             </p>
//           </div>
//         </Link>
//       ))}
//     </>
//   );
