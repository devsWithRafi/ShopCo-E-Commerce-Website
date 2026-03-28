'use client';

import { cn } from '@/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const BreadCrums = ({ ...props }) => {
    const pathname = usePathname();

    return (
        <div {...props} className='sm:text-md text-sm overflow-hidden w-full'>
            <span>
                <Link href={'/'}>Home</Link>
            </span>
            {pathname.split('/').map((item, index) => (
                <span key={index}>
                    <Link
                        href={`/${item}`}
                        className={cn(
                            'capitalize',
                            pathname.split('/').length - 1 === index &&
                                'pointer-events-none text-gray-500',
                        )}
                    >
                        {item.length > 15
                            ? item.slice(0, 15).replaceAll('-', ' ') + '...'
                            : item.replaceAll('-', ' ')}
                    </Link>
                    {pathname.split('/').length - 1 !== index && (
                        <span className="text-zinc-500">{' > '}</span>
                    )}
                </span>
            ))}
        </div>
    );
};

export default BreadCrums;
