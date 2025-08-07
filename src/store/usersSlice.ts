import { createSlice } from "@reduxjs/toolkit";

type User = {
  id: number;
  username: string;
  email: string;
  phone: string;
  location: string;
  role: string;
  description: string;
  img: string;
};

const initialState: User[] = [
  {
    id: 1,
    username: "Ahmed Ehab",
    email: "ahmedehab.eng@gmail.com",
    phone: "01011618272",
    location: "Egypt",
    role: "admin",
    description: "Frontend developer with a passion for UI/UX design.",
    img: "/logo.png",
  },
  {
    id: 2,
    username: "Sara Ali",
    email: "sara.ali@example.com",
    phone: "01022334455",
    location: "UAE",
    role: "editor",
    description: "Content creator and digital strategist.",
    img: "/logo2.png",
  },
  {
    id: 3,
    username: "Omar Hassan",
    email: "omar.hassan@example.com",
    phone: "01099887766",
    location: "Saudi Arabia",
    role: "viewer",
    description: "Passionate about tech and cloud computing.",
    img: "/logo.png",
  },
  {
    id: 4,
    username: "Layla Mahmoud",
    email: "layla.mahmoud@example.com",
    phone: "01044556677",
    location: "Jordan",
    role: "admin",
    description: "Project manager with a background in design.",
    img: "/logo2.png",
  },
  {
    id: 5,
    username: "Youssef Adel",
    email: "youssef.adel@example.com",
    phone: "01033445566",
    location: "Qatar",
    role: "editor",
    description: "Writes and curates educational content.",
    img: "/logo.png",
  },
  {
    id: 6,
    username: "Layla Mahmoud",
    email: "layla.mahmoud@example.com",
    phone: "01044556677",
    location: "Jordan",
    role: "admin",
    description: "Project manager with a background in design.",
    img: "/logo2.png",
  },
  {
    id: 7,
    username: "Youssef Adel",
    email: "youssef.adel@example.com",
    phone: "01033445566",
    location: "Qatar",
    role: "editor",
    description: "Writes and curates educational content.",
    img: "/logo.png",
  },
  {
    id: 8,
    username: "Layla Mahmoud",
    email: "layla.mahmoud@example.com",
    phone: "01044556677",
    location: "Jordan",
    role: "admin",
    description: "Project manager with a background in design.",
    img: "/logo.png",
  },
  {
    id: 9,
    username: "Youssef Adel",
    email: "youssef.adel@example.com",
    phone: "01033445566",
    location: "Qatar",
    role: "editor",
    description: "Writes and curates educational content.",
    img: "/logo.png",
  },
];

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    // Add reducers like addUser, removeUser, updateUser here if needed
  },
});

export default usersSlice.reducer;
