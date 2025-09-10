'use client';
import Image from 'next/image';

import SelectProjectForm from '@llh/components/ui/form/project/SelectProjectForm';
import React from 'react';

const Project = () => {
    return (
        <section className="flex flex-col items-center justify-center h-screen">
            <div className={`flex justify-center items-center bottom-0 mb-0 mt-10 gap-x-7`}>
                {/* <img src={'/images/prism-footer.svg'} alt=" Logo" className="object-contain w-full" /> */}

                <Image src="/images/prism-logo.svg" width={110} height={110} alt="prisma-logo" />
                <Image src="/images/powered-by.svg" width={70} height={70} alt="prisma-logo" />
                <Image src="/images/realEstate.svg" width={40} height={40} alt="prisma-logo" />
            </div>
            {/* <img src={'/images/prism-logo.svg'} width={150} height={100} alt=" Logo" className="object-contain" /> */}
            <div className="flex flex-col items-center justify-between max-w-[510px] px-4 pb-10">
                <div className="flex sm:w-[510px] mx-auto flex-col flex-1 justify-center gap-6 w-full mt-24 items-center h-full">
                    <h1 className="text-4xl font-black !mb-10">Select Project</h1>
                    <p className="text-center md:w-[400px] text-[#5B5B5B] mx-auto">
                        Select the LLHL Real Estate project you want to manage
                    </p>
                    <div className="w-full">
                        <SelectProjectForm />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Project;
