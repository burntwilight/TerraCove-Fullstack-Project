import { SignUp } from "@clerk/nextjs";

const SignUpPage = () => {
    return (
        <main className="h-screen flex justify-center items-center">
            <SignUp 
                appearance={
                    {
                        elements: {
                            formButtonPrimary:
                                'bg-orange-900 hover:bg-amber-950 hover:text-zinc-100 uppercase text-center'
                        }
                    }
                }
                redirectUrl={'/'}
            />
        </main>
    );
}
 
export default SignUpPage;