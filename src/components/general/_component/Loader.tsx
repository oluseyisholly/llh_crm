import { IconLoader2 } from '@tabler/icons-react';

const CustomLoader: React.FC<any> = () => {
    return (
        <div className="flex h-full w-full items-center justify-center">
            <IconLoader2 className="mr-2 h-10 w-10 animate-spin" />
        </div>
    );
};

export default CustomLoader;
