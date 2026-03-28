import { cn } from '@/lib/utils';

interface iProps {
    children: React.ReactNode;
    className?: string;
}

const SectionTitle = ({ children, className }: iProps) => {
    return (
        <h2 className={cn('sm:text-5xl text-3xl font-integralCF uppercase text-center', className)}>
            {children}
        </h2>
    );
};

export default SectionTitle;
