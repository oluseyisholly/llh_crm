/** @format */

import { NavLink } from "@llh/types/types";
import {
  Home,
  Users,
  Map,
  Wallet,
  UserCheck,
  BarChart,
  FileText,
  Settings,
} from "lucide-react";

export const navigationOptions: NavLink[] = [
  {
    id: "1",
    title: "Dashboard",
    href: `/home`,
    icon: <Home size={20} />,
  },
  {
    id: "2",
    title: "Investor",
    href: `/investor`,
    icon: <Users size={20} />,
  },
  {
    id: "3",
    title: "Plots",
    href: `/plots`,
    icon: <Map size={20} />,
  },
  {
    id: "4",
    title: "Wallet",
    href: `/wallet`,
    icon: <Wallet size={20} />,
  },
  {
    id: "5",
    title: "Agent Tracking",
    href: `/agent`,
    icon: <UserCheck size={20} />,
  },
  {
    id: "6",
    title: "Reports",
    href: `/Reports`,
    icon: <BarChart size={20} />,
  },
  {
    id: "7",
    title: "Audit Logs",
    href: `/Reports`,
    icon: <FileText size={20} />,
  },
  {
    id: "8",
    title: "Management",
    href: `/management`,
    icon: <Settings size={20} />,
  },
];
