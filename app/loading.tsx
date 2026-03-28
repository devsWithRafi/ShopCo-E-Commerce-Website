import Loader from '@/components/Loader';

const loading = () => {
    return (
        <div className="w-screen top-0 left-0 right-0 bottom-0 h-screen flex items-center justify-center bg-white fixed z-100">
            <Loader />
        </div>
    );
};

export default loading;
