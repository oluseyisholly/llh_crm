"use client";

import { useAppSelector } from "@llh/redux/store";
import ManagementForm from "./form";

const UpdateEmployee = ({}) => {
  const selectedAdminData = useAppSelector((state) => state.admin);
  const currentUser = useAppSelector((state) => state.auth.authData);
  
  // Always use current user's data for password changes
  // This ensures agents can edit their own profile and change password
  let dataToUse = currentUser || selectedAdminData;
  
  // Ensure all required fields are present for the form
  if (currentUser) {
    // Parse phone number if it contains country code
    let countryCode = currentUser.countryCode || '';
    let phoneNumber = currentUser.phoneNumber || '';
    
    if (phoneNumber && phoneNumber.startsWith('+') && !countryCode) {
      // Extract country code from phone number (assuming first 3-4 digits)
      const match = phoneNumber.match(/^(\+\d{1,4})(\d+)$/);
      if (match) {
        countryCode = match[1];
        phoneNumber = match[2];
      }
    }
    
    dataToUse = {
      ...currentUser,
      // Ensure these fields exist even if they're empty
      gender: currentUser.gender || '',
      countryCode: countryCode,
      phoneNumber: phoneNumber,
      // Ensure roleId is set
      roleId: currentUser.roleId || currentUser.role || '',
    };
  }

  console.log('Final data to use:', dataToUse);

  return <ManagementForm _data={{ ...dataToUse }} />;
};

export default UpdateEmployee;
