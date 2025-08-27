import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../../packages/card';

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../packages/select';

import { useState } from 'react';
import RequestedOffer from './requested-offer-table';
import AcceptedOffer from './accepted-offer-table';

type View = 'Requests' | 'Accepted';

export default function Offers() {
    const [isViewing, setView] = useState<View>('Requests');
    return (
        <div>
            {/* table */}
            <Card>
                <CardHeader>
                    <CardTitle className="font-semibold text-[24px]  p-0 ">Offer</CardTitle>
                    <CardDescription className="flex justify-between items-center mt-4 flex-wrap-reverse">
                        <section className="grid text-center grid-cols-2 gap-y-2 mt-2 w-full sm:w-[40%]">
                            {/* REQUESTED */}
                            <div
                                onClick={() => setView('Requests')}
                                className={`${
                                    isViewing === 'Requests'
                                        ? 'text-[rgba(0,128,128,1)] border-b-2 border-[rgba(0,128,128,1)]'
                                        : 'text-black border-none'
                                } pb-2 font-semibold cursor-pointer hover:opacity-70`}
                            >
                                Requests
                            </div>

                            {/* ACCEPTED */}
                            <div
                                onClick={() => setView('Accepted')}
                                className={`${
                                    isViewing === 'Accepted'
                                        ? 'text-[rgba(0,128,128,1)] border-b-2 border-[rgba(0,128,128,1)]'
                                        : 'text-black border-none'
                                } pb-2 font-semibold cursor-pointer hover:opacity-70`}
                            >
                                Accepted
                            </div>
                        </section>
                        <div className="w-full sm:w-fit  flex justify-end">
                            <Select>
                                <SelectTrigger className="w-[80px] sm:w-[110px] py-5">
                                    <SelectValue placeholder="Filter" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="light">Light</SelectItem>
                                    <SelectItem value="dark">Dark</SelectItem>
                                    <SelectItem value="system">System</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isViewing === 'Requests' && <RequestedOffer />}
                    {isViewing === 'Accepted' && <AcceptedOffer />}
                </CardContent>
            </Card>
        </div>
    );
}

export const tabs: View[] = ['Requests', 'Accepted'];
