export default function Loading() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
                <div className="relative w-16 h-16 mx-auto mb-6">
                    <div className="absolute inset-0 rounded-full border-2 border-brand-gold/20" />
                    <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-gold animate-spin" />
                </div>
                <p className="font-serif text-lg text-brand-cream">
                    Loading...
                </p>
                <p className="text-brand-muted text-sm mt-1">
                    Preparing something delicious
                </p>
            </div>
        </div>
    );
}
