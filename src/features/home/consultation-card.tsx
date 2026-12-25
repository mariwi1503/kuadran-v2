import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getContent } from "@/content/get-content";

export async function ConsultationCard() {
  const { consultation, homeServices } = await getContent();
  const { description, points, action } = homeServices.consultation;

  return (
    <div className="flex flex-col justify-between gap-10 bg-brand px-6 py-7 tablet:p-10">
      <div>
        <h3 className="font-heading text-title-lg leading-[1.2] font-medium">
          <Link href={consultation.href} className="underline decoration-2 underline-offset-[7px]">
            {consultation.name}
          </Link>
        </h3>
        <p className="mt-4.5 text-lead">{description}</p>
        <ul className="mt-6 grid list-disc gap-2.5 pl-5 text-body leading-[1.45]">
          {points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
      <Button href={action.href} variant="inverse" size="medium" className="self-start">
        {action.label}
      </Button>
    </div>
  );
}
