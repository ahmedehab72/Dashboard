import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Sheet, SheetTrigger } from "./ui/sheet";

type UserData = {
  username: string;
  email: string;
  phone: string;
  location: string;
  role: string;
  description: string;
};

interface UserInformationProps {
  userData: UserData;
}

const UserInformation: React.FC<UserInformationProps> = ({ userData }) => {
  return (
    <div>
      <div className="flex justify-between items-center p-1">
        <h1 className="text-lg font-semibold">User Information</h1>
        <Sheet>
          <SheetTrigger asChild>
            <Button>Edit User</Button>
          </SheetTrigger>
        </Sheet>{" "}
      </div>
      <div className="flex flex-col gap-2 mb-8 mt-4">
        <p className="text-sm text-muted-foreground">Profile completion</p>
        <Progress value={70} />
      </div>
      <div>
        <div className="flex items-center  mb-2">
          <p className="text-sm ">Username : </p>
          <p className="text-sm text-muted-foreground ml-1">
            {userData.username}
          </p>
        </div>
        <div className="flex items-center  mb-2">
          <p className="text-sm ">Email : </p>
          <p className="text-sm text-muted-foreground ml-1">{userData.email}</p>
        </div>
        <div className="flex items-center  mb-2">
          <p className="text-sm ">Phone : </p>
          <p className="text-sm text-muted-foreground ml-1">{userData.phone}</p>
        </div>
        <div className="flex items-center  mb-2">
          <p className="text-sm ">Location : </p>
          <p className="text-sm text-muted-foreground ml-1">
            {userData.location}
          </p>
        </div>
        <div className="flex items-center  mb-2">
          <p className="text-sm ">Role : </p>
          <Badge className="text-sm 00 ml-1">{userData.role}</Badge>
        </div>
        <p className="text-sm text-muted-foreground mt-4">
          Joined on 2025-01-01
        </p>
      </div>
    </div>
  );
};

export default UserInformation;
