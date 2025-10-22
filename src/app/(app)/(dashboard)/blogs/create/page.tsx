/* eslint-disable @next/next/no-img-element */
'use client';

import { uploadToCloudinary } from '@llh/_shared/_utils/upload';
import { createBlog, fetchBlog, updateBlog } from '@llh/queries/blog';
import { Button, Input } from '@packages/ui';
import { LLHSelect } from '@packages/ui/select-new';
import { PlusIcon } from 'lucide-react';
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
    const id = query.get('id');

    const [model, setModel] = useState('');
    const [title, setTitle] = useState('');
    const [status, setStatus] = useState('');
    const [notification, setNotification] = useState('');
    const [file, setFile] = useState('');

    const { data } = useQuery(['single-blog', id], () => fetchBlog(id || ''), { enabled: !!id });

    useEffect(() => {
        if (data) {
            if (!model && !title && !status && !file) {
                const singlePost = data ? data.edges[0] : {};
                setTitle(singlePost.title);
                setStatus(singlePost.status);
                setModel(singlePost.content);
                setFile(singlePost?.files?.[0]);
            }
        }
    }, [data, model, title, status, file]);

    const mutation = useMutation(id ? updateBlog : createBlog, {
        onSuccess: () => {
            toast.success(`Post ${status} successfully`);
            window.location.href = '/blogs';
        },
        onError: (e: Error) => {
            toast.error(e.message);
        }
    });

    const onFinish = (e) => {
        e.preventDefault();
        if (!status) setStatus('draft');
        if (!title && !model) {
            toast.error('Add Title or Content');
            return;
        }
        const data = {
            ...(id && { id: String(id) }),
            title,
            file,
            content: model,
            status: status || 'draft',
            ...(notification && { notification })
        };

        mutation.mutate(data);
    };

    return (
        <form className="grid grid-cols-2 gap-5 mt-10 mx-10" onSubmit={onFinish}>
            <div>
                <div className="flex items-center gap-3 mt-10 cursor-pointer">
                    {/* Label makes image & text clickable */}
                    <label htmlFor="file-upload" className="flex items-center gap-3 cursor-pointer">
                        <div className={`${file ? 'p-2' : 'flex justify-center items-center'} h-[180px] w-[300px] border-dashed border-[2px] border-Blue_primary bg-white`}>
                            {!file ? (
                                <PlusIcon />
                            ) : (
                                <img src={file} alt="user-picture" className='w-full h-full bg-cover' />
                            )}
                        </div>
                        <p className="text-[rgba(0,128,128,1)] sm:text-[16px] font-semibold">Upload photo</p>
                    </label>

                    {/* Hidden input, triggered by label */}
                    <Input
                        id="file-upload"
                        type="file"
                        className="hidden"
                        onChange={async (e) => {
                            const uploadedfile = e.target.files?.[0];
                            if (uploadedfile) {
                                try {
                                    const cloudinaryUrl = await uploadToCloudinary(uploadedfile);
                                    setFile(cloudinaryUrl);
                                } catch (error: any) {
                                    toast.error(error.message || 'Error uploading image');
                                }
                            }
                        }}
                    />
                </div>

                <div className="mt-5">
                    <Input
                        label="Title"
                        value={title}
                        type="text"
                        name="title"
                        className="space-y-2 w-full"
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>
                <div className="mt-7">
                    <FroalaEditor
                        tag="textarea"
                        config={config}
                        model={model}
                        onModelChange={(e: any) => setModel(e)}
                    />
                </div>
            </div>
            <div className="w-[40%] justify-end">
                <LLHSelect
                    label="Status"
                    value={status}
                    placeholder="Status"
                    options={[
                        { label: 'Draft', value: 'draft' },
                        { label: 'Published', value: 'published' }
                    ]}
                    onChange={(e) => setStatus(e.target.value)}
                />

                {status === "published" &&
                <LLHSelect
                    label="Notification"
                    value={notification}
                    placeholder="Status"
                    options={[
                        { label: 'SMS', value: 'sms' },
                        { label: 'Email', value: 'email' }
                    ]}
                    onChange={(e) => setNotification(e.target.value)}
                />}
            </div>

            <Button
                type="submit"
                className={`cursor-pointer w-40 bg-Green_primary text-[18px] h-[50px] rounded-[8px] text-white ${
                    mutation.isLoading ? 'opacity-50 animate-pulse' : ''
                }`}
            >
                {mutation.isLoading ? 'Saving...' : id ? 'Edit Post' : 'Add Post'}
            </Button>
        </form>
    );
}
