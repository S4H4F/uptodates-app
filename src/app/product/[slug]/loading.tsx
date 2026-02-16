export default function ProductLoading() {
    return (
        <div className="pt-24 pb-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Breadcrumb skeleton */}
                <div className="h-4 w-32 bg-brand-brown-light/50 rounded mb-8 animate-pulse" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
                    {/* Image skeleton */}
                    <div className="aspect-square rounded-2xl bg-brand-brown-light/50 animate-pulse" />

                    {/* Info skeleton */}
                    <div className="flex flex-col gap-4">
                        <div className="h-5 w-24 bg-brand-brown-light/50 rounded-full animate-pulse" />
                        <div className="h-10 w-3/4 bg-brand-brown-light/50 rounded animate-pulse" />
                        <div className="h-4 w-32 bg-brand-brown-light/50 rounded animate-pulse" />
                        <div className="h-8 w-24 bg-brand-brown-light/50 rounded animate-pulse mt-4" />
                        <div className="h-px w-full bg-brand-gold/15 my-4" />
                        <div className="space-y-3">
                            <div className="h-4 w-full bg-brand-brown-light/50 rounded animate-pulse" />
                            <div className="h-4 w-full bg-brand-brown-light/50 rounded animate-pulse" />
                            <div className="h-4 w-2/3 bg-brand-brown-light/50 rounded animate-pulse" />
                        </div>
                        <div className="grid grid-cols-2 gap-4 mt-6">
                            <div className="h-16 bg-brand-brown-light/50 rounded-lg animate-pulse" />
                            <div className="h-16 bg-brand-brown-light/50 rounded-lg animate-pulse" />
                        </div>
                        <div className="h-14 w-full bg-brand-gold/20 rounded-xl animate-pulse mt-6" />
                    </div>
                </div>
            </div>
        </div>
    );
}
