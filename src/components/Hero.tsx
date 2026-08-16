import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";       
import { ScrollTrigger } from "gsap/ScrollTrigger"; 
import gsap from "gsap";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";

gsap.registerPlugin(ScrollTrigger, SplitText);

const Hero = () => {
    const videoRef = useRef<HTMLVideoElement>(null);

    const isMobile = useMediaQuery({ maxWidth: 767 })

  useGSAP(() => {
    const heroSplit = new SplitText(".title", { type: "chars words" });
    const paragraphSplit = new SplitText(".subtitle", { type: "lines" });

    heroSplit.chars.forEach((char) => char.classList.add("text-gradient"));

    gsap.from(heroSplit.chars, {
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.05,
    });

    gsap.from(paragraphSplit.lines, {
      opacity: 0,
      yPercent: 100,
      duration: 1.8,
      ease: "expo.out",
      stagger: 0.05,
      delay: 1,
    });

    gsap.timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
      .to(".right-leaf", { y: 200 }, 0)
      .to(".left-leaf", { y: -200 }, 0)

      const startValue = isMobile ? 'top 50%' : 'center 60%';
      const endValue = isMobile ? '120% top' : 'bottom top';

    // Video animation timeline
    // Create the timeline with a default duration
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: 'video',
            start: startValue,
            end: endValue,
            scrub: true,
            pin: true,
        }
    })

    if(!videoRef.current) return;
    
    videoRef.current.onloadedmetadata = () => {
      if(!videoRef.current) return;
        tl.to(videoRef.current, {
            currentTime: videoRef.current.duration
        })
    }

    
  }, []);

  return (
    <>
      <section id="hero" className="noisy">
        <h1 className="title">YAARANA</h1>
        <img
          src="/images/hero-left-leaf.png"
          alt="left-leaf"
          className="left-leaf"
        />
        <img
          src="/images/hero-right-leaf.png"
          alt="right-leaf"
          className="right-leaf"
        />

        <div className="body">
          <div className="content">
            <div className="space-y-5 hidden md:block">
              <p>Authentic. Homely. Delicious.</p>
              <p className="subtitle">
                Taste the Flavors <br /> of Tradition
              </p>
            </div>

            <div className="view-cocktails">
              <p className="subtitle">
                Serving authentic North Indian cuisine with recipes passed down
                through generations. Every dish is crafted with love using
                fresh, handpicked ingredients.
              </p>
              <a href="#menu">Explore Our Menu</a>
            </div>
          </div>
        </div>
      </section>

      <div className="video absolute inset-0">
        <video
        ref={videoRef}
        src="/videos/output.mp4" muted playsInline preload="auto" />
      </div>
    </>
  );
};

export default Hero;
