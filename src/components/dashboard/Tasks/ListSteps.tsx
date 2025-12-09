import type { Dispatch, SetStateAction } from "react";
import type { Step } from "../../../types/types";
import { PlusCircleIcon, TrashIcon } from "@heroicons/react/24/outline";
import { toast } from "sonner";

export default function ListSteps ({ steps, setSteps }: { steps: Step[], setSteps: Dispatch<SetStateAction<Step[]>>}) {
    const createStep = () => {
        if (steps.length > 5) {
            toast.error('Limit of steps reached')
            return
        }

        setSteps((prev) => ([ ...prev, { numberStep: (prev[prev.length - 1].numberStep) + 1, stepContent: '' }]))
    }

    const deleteStep = (numberStep: number) => {
        if (steps.length < 2) {
            toast.error('Cannot delete last step')
            return
        }

        setSteps(steps.filter(step => step.numberStep !== numberStep))
    }

    const handleStepContent = (step: Step, value: string | null) => {
        setSteps(steps.map(stepElement => (
            stepElement.numberStep === step.numberStep
            ? { ...stepElement, stepContent: value}
            : { ...stepElement } 
        )))
    }

    return (
        <section className="w-full flex flex-col gap-5 z-1">
            <div className="flex justify-center flex-col gap-5">
                {
                    steps.map((step) => (
                        <div key={`step-${step.numberStep}`} className="flex items-center justify-center gap-2">
                            <button
                                onClick={() => deleteStep(step.numberStep)} 
                                className="
                                    relative
                                    z-1
                                    flex justify-center items-center
                                    p-3 w-[50px] rounded-lg
                                    bg-(--primary-color)/10
                                    border border-(--secondary-color)/30
                                    backdrop-blur-md
                                    shadow-[0_5px_10px_0_rgba(95,169,208,0.3)]
                                    text-(--secondary-color) font-semibold
                                    transition-all duration-300 ease-in-out
                                    hover:scale-105
                                "
                                type="button">
                                    <TrashIcon className="w-6 h-6" />
                            </button>
                            <input 
                                type="text"
                                value={step.stepContent!}
                                onChange={(e) => handleStepContent(step, e.target.value)} 
                                placeholder={`Step ${step.numberStep + 1}...`}
                                className="w-full flex-1 p-3 rounded-lg focus:outline-0 bg-transparent border 
                                border-white/30 focus:border-(--secondary-color) transition-all duration-200 
                                focus:ring-0 shadow-[0_0px_10px_0_rgba(95,169,208,0.3)]"
                            />
                        </div>
                    ))
                } 
            </div>
            
            <button
                onClick={() => createStep()} 
                className="
                    relative
                    z-1
                    flex justify-center items-center
                    gap-2
                    p-3 w-[150px] rounded-lg
                    bg-(--primary-color)/10
                    border border-(--secondary-color)/30
                    backdrop-blur-md
                    shadow-[0_5px_10px_0_rgba(95,169,208,0.3)]
                    text-(--secondary-color) font-semibold
                    transition-all duration-300 ease-in-out
                    hover:scale-105
                "
                type="button">
                    <PlusCircleIcon className="w-5 h-5" />
                    Add Step
            </button>
        </section>
    )
}