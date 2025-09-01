import BackButton from '@llh/components/general/backbutton';
import { Label } from '../../../../../../packages/label';
import { Badge } from '@packages/badge';
import StatusBar from '@packages/statusBar';
import ViewTransactions from '@llh/components/wallet/viewTransactions';

export default function Page() {
    return (
        <div className='px-[78px]'>
            <ViewTransactions/>
        </div>
    );
}
