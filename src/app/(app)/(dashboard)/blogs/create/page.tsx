'use client';

import { createBlog, fetchBlog, updateBlog } from '@llh/queries/blog';
import { Button, Input } from '@packages/ui';
import { LLHSelect } from '@packages/ui/select-new';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import FroalaEditor from 'react-froala-wysiwyg';
import { useMutation, useQuery } from 'react-query';
import { toast } from 'sonner';

const config = {
    placeholderText: 'Edit Your Content Here!',
    charCounterCount: false
};


export default function Page() {
    const query = useSearchParams();
    const id = query.get("id");

    const [model, setModel] = useState('');
    const [title, setTitle] = useState("");
    const [status, setStatus] = useState("");

    const { data } = useQuery(["single-blog", id], () => fetchBlog(id || ""), { enabled: !!id });

    useEffect(() => {
        if (data) {
            if (!model && !title && !status) {
                const singlePost = data ? data.edges[0] : {}
                setTitle(singlePost.title);
                setStatus(singlePost.status);
                setModel(singlePost.content);
            }
        }
    }, [data, model, title, status])

    const mutation = useMutation(id ? updateBlog : createBlog, {
        onSuccess: () => {
            toast.success(`Post ${status} successfully`);
            window.location.href = "/blogs"
        },
        onError: (e: Error) => {
            toast.error(e.message);
        }
    })

    const onFinish = (e) => {
        e.preventDefault();
        if (!status) setStatus("draft");
        if (!title && !model) {
            toast.error("Add Title or Content");
            return
        }
        const data = {
            ...(id && { id: String(id) }),
            title,
            content: model,
            status: status || 'draft',
        }

        mutation.mutate(data);
    }

    return (
        <form className="grid grid-cols-2 gap-5 mt-10 mx-10" onSubmit={onFinish}>
            <div>
            <Input label="Title" value={title} type="text" name="title" className="space-y-2 w-full" onChange={(e) => setTitle(e.target.value)} />
            <div className='mt-7'>
            <FroalaEditor
                tag="textarea"
                config={config}
                model={model}
                onModelChange={(e: any) => setModel(e)}
            />
            </div>
            </div>
            <div className='w-[40%] justify-end'>
                <LLHSelect 
                label='Status'
                value={status}
                placeholder='Status'
                options={[
                    { label: "Draft", value: "draft" },
                    { label: "Published", value: "published" },
                ]}
                onChange={(e) => setStatus(e.target.value)}
                />
            </div>

            <Button
                type="submit"
                className={`cursor-pointer w-40 bg-Green_primary text-[18px] h-[50px] rounded-[8px] text-white ${
                    mutation.isLoading ? 'opacity-50 animate-pulse' : ''
                }`}
            >
                {mutation.isLoading ? 'Saving...' : id ? "Edit Post" :  'Add Post'}
            </Button>
        </form>
    );
}
