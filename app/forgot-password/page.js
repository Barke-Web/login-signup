"use client";

import Image from "next/image";

export default function ForgetPage() {

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            {/* Card wrapper */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row w-full max-w-6xl min-h-[75vh]">

                {/* Left side with background image */}
                <div className="hidden lg:flex w-1/2 relative">
                    <Image
                        src="/LoginBg.png"
                        alt="Background"
                        fill
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black opacity-40"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <h1 className="text-white text-4xl font-bold">Welcome Back!</h1>
                    </div>
                </div>

                {/* Right side with login form */}
                <div className="flex flex-1 items-center justify-center p-8">
                    <div className="w-full max-w-md space-y-6">
                        {/* Logo */}
                        <div className="flex justify-center">
                            <Image src="/Novel.png" alt="Logo" width={150} height={150} />
                        </div>

                        {/* Form */}
                        <form className="space-y-6 bg-white p-6 rounded-2xl shadow-lg">
                            <h2 className="text-center text-2xl font-bold text-gray-900">
                                Forgot your password
                            </h2>

                            <div className="space-y-4">
                                {/* Email field */}
                                <div>
                                    <label htmlFor="email" className="sr-only">
                                        Email
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        placeholder="Email"
                                        className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                                    />
                                </div>

                            {/* Submit button */}
                            <div>
                                <button
                                    type="submit"
                                    className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                                >
                                    Submit
                                </button>
                            </div>
                            </div>
                        </form>
                        </div>
                        </div>
                        </div>
                        </div>
    );
}
