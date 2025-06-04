/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './slidesshow.css';
import { Autoplay, FreeMode, Pagination } from 'swiper/modules';
import Image from 'next/image';

interface Props {
    images: string[];
    title: string;
    className?: string;
}



const ProductMobileSlidesShow = ({ images, title, className }: Props) => {


    return (
        <div className={className}>
            <Swiper
                style={{
                    width: '100vw',
                    height: '500px',
                }}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                autoplay={
                    {
                        delay: 2000,
                    }
                }
                modules={[FreeMode, Autoplay, Pagination]}
                className="mySwiper2"
            >
                {
                    images.map((image) => (
                        <SwiperSlide key={image}>
                            <Image
                                width={600}
                                height={500}
                                src={`/products/${image}`}
                                className="object-fill"
                                alt={title}
                            />
                        </SwiperSlide>
                    ))
                }
            </Swiper>
        </div>

    )
}

export default ProductMobileSlidesShow;