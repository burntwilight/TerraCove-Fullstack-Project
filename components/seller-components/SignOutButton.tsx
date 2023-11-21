import { useClerk } from "@clerk/clerk-react";
import { useRouter } from 'next/navigation'
import { FaSignOutAlt } from "react-icons/fa";
 
const SignOutButton = () => {
  const { signOut } = useClerk();
  const router = useRouter()
 
  return (
    // Clicking on this button will sign out a user and reroute them to the "/" (home) page.
    <button className="rotate-180 flex flex-row-reverse" onClick={() => signOut(() => router.push("/"))}><FaSignOutAlt size={20} /></button>
  );
};

export default SignOutButton