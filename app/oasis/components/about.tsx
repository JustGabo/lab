import React from "react";
import Image from "next/image";

const About = () => {
    return (
        <div className="px-16 bg-[#040404] text-white py-20">
            <div className="flex">
                <h3 className="w-[13%]">About Oasis</h3>
                <div className="flex items-start gap-5 w-[87%]">
                    <div className="h-full w-[40%] relative bg-red-600">
                        <Image src="/oasis/oasis-about.png" alt="oasis-about" fill className='object-cover' />
                    </div>

                    <div className="flex flex-col gap-5 w-[60%] text-[13.3px] pr-16">
                        <p>
                            Oasis was a British rock band formed in Manchester
                            in 1991, fronted by brothers Liam and Noel
                            Gallagher. They rose to fame during the Britpop era
                            thanks to their provocative attitude and a sound
                            inspired by classic rock, achieving immediate impact
                            with their debut album, Definitely Maybe (1994)
                        </p>
                        <p>
                            Their breakthrough came with (What’s the Story)
                            Morning Glory? (1995), one of the most influential
                            albums of the 1990s, which included iconic songs
                            like Wonderwall and Don’t Look Back in Anger. Oasis
                            achieved worldwide fame, filled stadiums, and became
                            a cultural icon of the United Kingdom.
                        </p>
                        <p>
                            Internal tensions plagued the band's career and led
                            to their breakup in 2009, following the release of
                            Dig Out Your Soul (2008). Even so, Oasis's legacy
                            lives on, with songs that continue to resonate and a
                            lasting influence on rock history.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
