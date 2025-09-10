import {
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@packages/alert-dialog';
import { CustomButton } from './CustomButton';

export default function CustomAlert({ title, action = 'Deactivate', handleAction, isLoading }) {
    return (
        <>
            <AlertDialogContent className="px-10 rounded-[2px] w-[520px]">
                <AlertDialogHeader className="flex flex-col gap-[16px] items-center border-red-700 ">
                    <AlertDialogTitle className="text-center text-3xl w-[300px]">{title}</AlertDialogTitle>
                    <AlertDialogDescription className="text-lg text-center  ">
                        You can’t undo this action.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className="items-center pt-[20px]">
                    <CustomButton disabled={isLoading} onClick={() => handleAction()} className=" w-[150px]" variant={'danger'}>
                        {action}
                    </CustomButton>
                    <AlertDialogCancel onClick={() => {}} className="h-12 w-[150px]">
                        Cancel
                    </AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </>
    );
}
