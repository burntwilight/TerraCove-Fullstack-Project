import { SignIn } from '@clerk/nextjs'

const SignInPage = () => {
    return ( 
        <main className="h-screen flex justify-center items-center">
            <SignIn
                appearance={
                    {
                        elements: {
                            formButtonPrimary:
                                'bg-orange-900 hover:bg-amber-950 hover:text-zinc-100 uppercase text-center'
                        }
                    }
                }
            />
        </main>
    );
}
 
export default SignInPage;