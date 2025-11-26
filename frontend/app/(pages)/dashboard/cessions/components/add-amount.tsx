import React, { useState } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@nextui-org/modal";
import { useUserSelected } from "@/store/user-selected";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ApiClient } from "@/client-api";
import toast from "react-hot-toast";
import { Spinner } from "@nextui-org/spinner";

export default function AddAmountButton() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { application, setApplication } = useUserSelected();
  const queryClient = useQueryClient();
  const [amount, setAmount] = useState<string | number>(application?.amount ? application?.amount : 0 );
  
  const { mutate, isPending, isSuccess, reset } = useMutation({
    mutationFn: async () => {
      return ApiClient.service.cessionAddAmount(
        application?.application_ref,
        amount
      );
    },
    gcTime: 0,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getCessions"] });
      if (application?.id) {
        setApplication({
          ...application,
          amount: amount,
          status: "PENDING"
        });
      }
      toast.success("Montant mis à jour avec succès");
    },
    onError: () => {
      toast.error("Une erreur est survenue");
    },
  });

  return (
    <>
      <button
        onClick={onOpen}
        className="bg-[#01E742] text-[#1B4176] px-[40px] uppercase hover:opacity-80 duration-200 transition-all py-[18px] w-full rounded-[10px] text-[16px] font-semibold"
      >
        Ajouter un montant
      </button>
      <Modal
        // backdrop="blur"
        isDismissable={!isPending}
        // size="5xl"
        size="xl"
        isOpen={isOpen}
        onClose={() => {
          onClose();
          reset();
        }}
        classNames={
          {
            // body: " bg-red-500 ",
            // backdrop: "bg-[#292f46]/50 backdrop-opacity-40",
            // base: isSuccess ? "" : "",
            // header: "border-b-[1px] border-[#292f46]",
            // footer: "border-t-[1px] border-[#292f46]",
            // closeButton: "hover:bg-white/5 active:bg-white/10",
          }
        }
      >
        <ModalContent>
          {(onClose) => (
            <>
              {!isPending && (
                <ModalHeader
                  className={
                    "flex flex-col gap-1 text-[13px] font-montserrat font-semibold " +
                    (isSuccess ? "text-[#0c0c0d]" : "text-[#0c0c0d]")
                  }
                >
                  {isSuccess
                    ? "Redirection"
                    : "Ajouter un montant"}
                </ModalHeader>
              )}
              <ModalBody className=" w-full flex ">
                {!isPending ? (
                  isSuccess ? (
                    <div className=" flex flex-1 flex-col justify-center items-center ">
                      <p className="text-base font-semibold font-montserrat text-red-500 uppercase">
                        Le montant à été rajouté
                      </p>
                    </div>
                  ) : (
                    <div className="container mx-auto">
                      <div className="w-full pt-4 pb-10 rounded-[10px] flex-col gap-[25px]">
                        <div className="text-zinc-400 px-4 text-base font-semibold font-montserrat uppercase">
                          Montant
                        </div>
                        <input
                            type="number"                           
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)
                            }
                            // placeholder="demo@gmail.com"
                            className="border-b w-full text-[#0C0C0D] mt-4 outline-none border-[#C1C7CD] px-[16px] py-[12px] h-[48px]"
                        />
                      </div>
                    </div>
                  )
                )
                : (
                  <div className=" flex flex-1 flex-col justify-center items-center ">
                    <Spinner size="lg" color="default" />
                    {/* <p className="text-base font-semibold font-montserrat text-center mt-3 text-[#0c0c0d] uppercase">
                      Vous allez êtes redirigez vers le service de signature
                      électronique
                    </p> */}
                  </div>
                )}
              </ModalBody>{" "}
              {!isPending && (
                <ModalFooter>
                  {!isSuccess ? (
                    <>
                      <button
                        onClick={() => {
                          mutate()
                        }}
                        className="bg-green-500 text-white py-3 px-3 rounded-md uppercase text-[14px] font-montserrat font-semibold "
                      >
                        Enrégistrer le montant
                      </button>
                      <button
                        className="text-primary py-3 px-3 rounded-md uppercase text-[14px] font-montserrat font-semibold "
                        onClick={onClose}
                      >
                        Annuler
                      </button>
                    </>
                  ) : (
                    <button
                      className="text-primary bg-[#e8ecf1] py-3 px-3 rounded-md uppercase text-[14px] font-montserrat font-semibold "
                      onClick={onClose}
                    >
                      Fermer
                    </button>
                  )}
                </ModalFooter>
              )}
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
