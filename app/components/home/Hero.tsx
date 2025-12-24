import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Hero() {
    return (
        <section className="relative w-full min-h-[600px] bg-white flex items-center overflow-hidden">
            {/* Background Texture Overlay (Optional subtle noise) */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none"></div>

            <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

                {/* Left Column: Text & CTA */}
                <div className="flex flex-col items-start space-y-8">

                    {/* Large Hero Logo Graphic Simulation */}
                    <div className="w-full max-w-md">
                        {/* Note: In a real app, replace this SVG with your actual transparent PNG logo */}
                        <div className="flex flex-col leading-none">
                            <Image src={'/RATA GARBAGE.png'} alt="RATA GARBAGE" width={502} height={502} />

                        </div>
                    </div>

                    <div className="space-y-2 px-10 ">
                        <h1 className="text-[#218e5a] text-xl lg:text-2xl font-medium">
                            Commercial Waste and Dumpster
                        </h1>
                        <h2 className="text-[#322f2f] text-xl lg:text-2xl font-medium">
                            Rental Services East Haven CT
                        </h2>
                    </div>

                    <Button
                        size="lg"
                        className="bg-[#218e5a] mx-10 hover:bg-[#d94100] text-white font-bold text-lg px-10 py-6 rounded-sm uppercase tracking-wide"
                    >
                        Book Now
                    </Button>
                </div>

                {/* Right Column: Truck Image */}
                <div className="relative h-[400px] lg:h-[600px] w-full mt-10 lg:mt-0">
                    {/* NOTE: Replace '/truck.jpg' with your actual image path.
             I used object-contain to match the clean cutout look in your image 
          */}
                    <div className="w-full h-full bg-zinc-800/20 rounded-lg overflow-hidden relative">
                        {/* Placeholder for the truck image */}
                        <img
                            src="/image6.jpg"
                            alt="Dumpster Truck"
                            className="w-full h-full object-cover object-center lg:object-right mask-image-gradient"
                            style={{ maskImage: 'linear-gradient(to right, transparent, black 10%)' }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#322f2f] via-transparent to-transparent"></div>
                    </div>
                </div>

            </div>
        </section>
    );
}