'use client'
import BlogTable from '@llh/components/investor/table/blog-table'
import { fetchBlog } from '@llh/queries/blog'
import { Button } from '@packages/ui'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useQuery } from 'react-query'

const Page = () => {
    const router = useRouter();
    const { data, isLoading } = useQuery('blogs', () => fetchBlog());

  return (
    <div className="min-h-screen px-[5px]  lg:px-[70px] ">
            <div className="py-5 flex justify-between">
                <p className="text-3xl font-black">Blogs</p>
                <Button onClick={() => router.push("/blogs/create")}>Add Post</Button>
            </div>

            <div className="">
                <BlogTable isLoading={isLoading} data={data?.edges || []} />
            </div>
        </div>
  )
}

export default Page
