/* eslint-disable @next/next/no-img-element */
'use client';

import SelectProjectForm from '@llh/components/ui/form/project/SelectProjectForm';
import React from 'react';

const Project = () => {
    return (
        <section className="flex flex-col items-center justify-center h-screen m">
            <img src={'/images/prism-logo.svg'} width={150} height={100} alt=" Logo" className="object-contain" />
            <div className="flex flex-col items-center justify-between h-full max-w-[510px] px-4 pb-10">
                <div className="flex sm:w-[510px] mx-auto flex-col flex-1 justify-center gap-6 w-full items-center h-full">
                    <h1 className="text-4xl font-semibold ">Select Project</h1>
                    <p className="text-center md:w-[400px] text-[#5B5B5B] mx-auto">
                        Select the Lagos Lagoon Highway Limited Real Estate project you want to manage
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
