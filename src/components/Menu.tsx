'use client';

import { allMenuItems } from '../../constants/index.js';
import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

// Define the menu item type
type MenuItem = {
  id: string | number;
  name: string;
  image: string;
  title: string;
  description: string;
};

const Menu = () => {
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  useGSAP(() => {
    gsap.fromTo('#title', { opacity: 0 }, { opacity: 1, duration: 1 });

    gsap.fromTo(
      '.cocktail img',
      { opacity: 0, xPercent: -100 },
      {
        xPercent: 0,
        opacity: 1,
        duration: 1,
        ease: 'power1.inOut',
      }
    );

    gsap.fromTo(
      '.details h2',
      { yPercent: 100, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        ease: 'power1.inOut',
      }
    );

    gsap.fromTo(
      '.details p',
      { yPercent: 100, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        ease: 'power1.inOut',
      }
    );
  }, [currentIndex]);

  const totalItems = allMenuItems.length;

  const goToSlide = (index: number): void => {
    const newIndex = (index + totalItems) % totalItems;
    setCurrentIndex(newIndex);
  };

  const getItemAt = (indexOffset: number): MenuItem => {
    return allMenuItems[
      (currentIndex + indexOffset + totalItems) % totalItems
    ];
  };

  const currentItem = getItemAt(0);
  const prevItem = getItemAt(-1);
  const nextItem = getItemAt(1);

  return (
    <section id="menu" aria-labelledby="menu-heading">
      <img src="/images/slider-left-leaf.png" alt="left-leaf" id="m-left-leaf" />
      <img src="/images/slider-right-leaf.png" alt="right-leaf" id="m-right-leaf" />

      <h2 id="menu-heading" className="sr-only">
        Our Menu
      </h2>

      <nav className="cocktail-tabs" aria-label="Menu Navigation">
        {allMenuItems.map((item: MenuItem, index: number) => {
          const isActive = index === currentIndex;

          return (
            <button
              key={item.id}
              className={`${
                isActive
                  ? 'text-white border-white'
                  : 'text-white/50 border-white/50'
              }`}
              onClick={() => goToSlide(index)}
            >
              {item.name}
            </button>
          );
        })}
      </nav>

      <div className="content">
        <div className="arrows">
          <button
            className="text-left"
            onClick={() => goToSlide(currentIndex - 1)}
          >
            <span>{prevItem.name}</span>
            <img
              src="/images/right-arrow.png"
              alt="right-arrow"
              aria-hidden="true"
            />
          </button>

          <button
            className="text-left"
            onClick={() => goToSlide(currentIndex + 1)}
          >
            <span>{nextItem.name}</span>
            <img
              src="/images/left-arrow.png"
              alt="left-arrow"
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="cocktail">
          <img src={currentItem.image} className="object-contain" />
        </div>

        <div className="recipe">
          <div ref={contentRef} className="info">
            <p>Dish:</p>
            <p id="title">{currentItem.name}</p>
          </div>

          <div className="details">
            <h2>{currentItem.title}</h2>
            <p>{currentItem.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;