import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQAccordionCustomProps {
  title: string;
  content: string;
}

const FAQAccordionCustom = ({ title, content }: FAQAccordionCustomProps) => {
  return (
    <Accordion
      type="single"
      collapsible
      className="flex w-full max-w-xl flex-col space-y-4"
    >
      <AccordionItem value={title}>
        <AccordionTrigger className="text-lg font-bold">
          {title}
        </AccordionTrigger>
        <AccordionContent>{content}</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default FAQAccordionCustom;
