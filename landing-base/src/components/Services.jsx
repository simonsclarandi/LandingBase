import { useState } from 'react';
import { Button, Dialog, DialogContent, IconButton, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CloseIcon from '@mui/icons-material/Close';

import { siteConfig } from '../config/siteConfig';

export default function Services() {
  const { services, hero } = siteConfig;
  const [open, setOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState(null);

  const handleOpen = (treatment) => {
    setSelectedTreatment(treatment);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setTimeout(() => setSelectedTreatment(null), 250);
  };

  return (
    <section id="servicios" className="py-24 bg-gray-50">
      <div className="px-6 mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="block mb-3 text-sm font-bold tracking-widest uppercase text-primary-main">
              Tratamientos
            </span>
            <h2 className="max-w-4xl text-4xl font-extrabold tracking-tight text-secondary-main md:text-5xl">
              {services.title} <span className="text-primary-main">{services.titleHighlight}</span>
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-gray-600">
            {services.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {services.items.map((item, index) => (
            <article
              key={item.title}
              className={`group relative flex min-h-[360px] overflow-hidden rounded-lg border border-gray-100 bg-secondary-main shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                index < 2 ? 'xl:col-span-2' : ''
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10"></div>

              <div className="relative z-10 flex flex-col justify-end w-full p-6">
                <span className="mb-3 text-xs font-black tracking-widest uppercase text-primary-main">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mb-2 text-2xl font-extrabold text-white">
                  {item.title}
                </h3>
                <p className="mb-4 text-sm font-bold leading-snug text-primary-main">
                  {item.subtitle}
                </p>
                <p className="mb-5 text-sm leading-relaxed text-gray-200">
                  {item.description}
                </p>

                <Button
                  onClick={() => handleOpen(item)}
                  variant="outlined"
                  size="small"
                  endIcon={<ArrowForwardIcon />}
                  sx={{ width: 'fit-content', color: 'white', borderColor: 'primary.main', borderWidth: 2, '&:hover': { bgcolor: 'primary.main', color: 'secondary.main', borderColor: 'primary.main', borderWidth: 2 } }}
                >
                  Saber más
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { borderRadius: '16px', overflow: 'hidden' } }}
      >
        {selectedTreatment && (
          <div className="relative bg-white">
            <IconButton
              onClick={handleClose}
              aria-label="Cerrar servicio"
              sx={{ position: 'absolute', right: 10, top: 10, color: '#6b7280', zIndex: 10, bgcolor: 'rgba(255,255,255,0.85)', '&:hover': { color: 'secondary.main', bgcolor: 'white' } }}
            >
              <CloseIcon />
            </IconButton>

            <DialogContent sx={{ p: 0 }}>
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="flex flex-col justify-center p-7 md:p-9">
                  <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 900, letterSpacing: 1.5 }}>
                    {selectedTreatment.title}
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 900, color: 'secondary.main', mt: 1, mb: 2, lineHeight: 1.1 }}>
                    {selectedTreatment.subtitle}
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#4b5563', mb: 3, lineHeight: 1.7, whiteSpace: 'pre-line' }}>
                    {selectedTreatment.extraInfo}
                  </Typography>

                  <Button
                    component="a"
                    variant="contained"
                    href={hero.ctaLink}
                    onClick={handleClose}
                    startIcon={<CalendarMonthIcon />}
                    sx={{ width: 'fit-content', bgcolor: 'secondary.main', color: 'white', '&:hover': { bgcolor: 'primary.main', color: 'secondary.main' } }}
                  >
                    Consultar por este servicio
                  </Button>
                </div>

                <div className="flex items-center justify-center p-4 bg-gray-100 min-h-[420px]">
                  {selectedTreatment.igEmbed ? (
                    <iframe
                      src={selectedTreatment.igEmbed}
                      className="w-full h-[520px] rounded-lg border border-gray-200 bg-white shadow-sm md:h-[620px]"
                      frameBorder="0"
                      scrolling="no"
                      allowTransparency="true"
                      allow="encrypted-media"
                      title={`Video de ${selectedTreatment.title}`}
                    ></iframe>
                  ) : (
                    <img
                      src={selectedTreatment.image}
                      alt={`Imagen representativa de ${selectedTreatment.title}`}
                      className="object-cover w-full h-[420px] rounded-lg shadow-sm md:h-full"
                    />
                  )}
                </div>
              </div>
            </DialogContent>
          </div>
        )}
      </Dialog>
    </section>
  );
}
