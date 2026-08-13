import React from "react";

export interface AnnouncementBarProps {
  icon?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Faixa de destaque no topo do Header. Pensada para trocar de campanha em
 * campanha (promoção da semana, novidade, aviso de horário) sem editar o
 * Header — troque o conteúdo passado em `page.tsx`/`layout.tsx`, não aqui.
 * Nunca coloque aqui uma condição comercial (ex.: valor de frete grátis)
 * que não tenha sido confirmada com o cliente.
 */
export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ icon, children }) => {
  return (
    <div className="bg-primary text-white text-xs py-2 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2">
      {icon}
      <span>{children}</span>
    </div>
  );
};
