import { Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import { siteConfig } from '../config/siteConfig';

export default function Hero() {
  const { hero, brand } = siteConfig;

  return (
    <section
      className="relative flex min-h-[calc(100vh-96px)] items-center overflow-hidden bg-cover bg-center px-5 py-20"
      style={{ backgroundImage: `url('${hero.backgroundImage}')` }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/88 to-white/32"></div>
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-gray-50 to-transparent"></div>

      <div className="relative z-10 w-full mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-4 py-2 mb-6 text-xs font-black tracking-widest uppercase border rounded-full border-primary-main/30 bg-white/80 text-secondary-main shadow-sm">
            <span className="w-2 h-2 rounded-full bg-primary-main"></span>
            {brand.name}
          </span>

          <h1
            className="mb-5 text-5xl font-black leading-none tracking-tight text-primary-main md:text-7xl lg:text-8xl"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            {hero.title}
          </h1>

          <h2 className="max-w-2xl mb-6 text-3xl font-extrabold leading-tight text-secondary-main md:text-5xl">
            {hero.subtitle}
          </h2>

          <p className="max-w-2xl mb-8 text-lg leading-relaxed text-gray-700 whitespace-pre-line md:text-xl">
            {hero.description}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              component="a"
              href={hero.ctaLink}
              variant="contained"
              size="large"
              startIcon={<CalendarMonthIcon />}
              sx={{ px: 5, py: 1.7, boxShadow: 3, '&:hover': { bgcolor: 'secondary.main', color: 'primary.main', boxShadow: 6 } }}
            >
              {hero.ctaText}
            </Button>
            <Button
              component="a"
              href="#servicios"
              variant="outlined"
              size="large"
              endIcon={<ArrowForwardIcon />}
              sx={{ px: 4, py: 1.7, borderWidth: 2, bgcolor: 'rgba(255,255,255,0.82)', '&:hover': { borderWidth: 2, bgcolor: 'white' } }}
            >
              Ver tratamientos
            </Button>
          </div>

          <ul className="grid max-w-2xl grid-cols-1 gap-3 mt-8 sm:grid-cols-3">
            {hero.bullets.map((bullet) => (
              <li key={bullet} className="flex items-center gap-2 px-4 py-3 text-sm font-bold text-gray-700 bg-white border border-gray-100 rounded-lg shadow-sm">
                <CheckCircleIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                <span>{bullet.replace('✔️ ', '')}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
