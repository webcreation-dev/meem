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

export default function ValidateButton() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { application, setApplication } = useUserSelected();
  const queryClient = useQueryClient();

  const { mutate, isPending, isSuccess, reset } = useMutation({
    mutationFn: async (data) => {
      return ApiClient.service.applicationChangeDecision(
        application?.application_id,
        "ISSUED"
      );
    },
    gcTime: 0,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["getServices"] });
      toast.success("Cette demande a été validée puis redirigée vers l'étape suivante.", {position: "top-right", duration: 3000});
      // delete data.application;
      // delete data.user;
      const newStage = application?.lastStage === null ? {
        order: 1,
        name: "SECRETARY",
        comment: null,
        user: null
      } : application?.lastStage?.name === "SECRETARY" ? {
        order: 2,
        name: "COMITY",
        comment: null,
        user: null
      } : application?.lastStage?.name === "COMITY" ? {
        order: 3,
        name: "DIRECTION",
        comment: null,
        user: null
      } : application?.lastStage?.name === "DIRECTION" ? {
        order: 4,
        name: "MINISTRY",
        comment: null,
        user: null
      } : null

      
      if (application?.id) {
        setApplication({
          ...application,
          lastStage: newStage,
          stages: [...(application?.stages || []), newStage],
        });
      }
    },
    onError: () => {
      toast.error("Une erreur est survenue");
    },
  });

  return (
    <>
      <button
        onClick={onOpen}
        className="bg-[#01E742] text-[#1B4176] px-[40px] uppercase hover:opacity-80 duration-200 transition-all py-[18px] w-full rounded-[10px] font-montserrat text-[16px] font-semibold"
      >
        {application?.lastStage == null
          ? "Bon pour étude"
          : application?.lastStage?.name !== "SECRETARY"
          ? "Valider"
          : "Valider"}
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
        classNames={{
          // body: " bg-red-500 ",
          // backdrop: "bg-[#292f46]/50 backdrop-opacity-40",
          base: isSuccess ? "bg-primary" : "",
          // header: "border-b-[1px] border-[#292f46]",
          // footer: "border-t-[1px] border-[#292f46]",
          // closeButton: "hover:bg-white/5 active:bg-white/10",
        }}
      >
        <ModalContent>
          {(onClose) => (
            <>
              {!isPending && (
                <ModalHeader
                  className={
                    "flex flex-col gap-1 text-[13px] font-montserrat font-semibold " +
                    (isSuccess ? "text-green-600" : "text-[#0c0c0d]")
                  }
                >
                  {isSuccess ? "Redirection" : application?.lastStage == null
                  ? "Bon pour étude"
                  : application?.lastStage?.name !== "SECRETARY"
                  ? "Validation d’une demande"
                  : "Bon pour étude" }
                </ModalHeader>
              )}
              <ModalBody className=" w-full min-h-[170px] flex ite ">
                {!isPending ? (
                  isSuccess ? (
                    <div className=" flex flex-1 flex-col justify-center items-center ">
                      <p className="text-base font-semibold font-montserrat text-[#fff] uppercase">
                        Votre validation a été transmise
                      </p>
                    </div>
                  ) : (
                    <p className="text-base font-semibold font-montserrat text-[#0c0c0d] uppercase">
                      êtes vous sûr(e) de vouloir envoyer la demande {" "}
                      <span className=" text-primary ">
                        n° {application?.application_ref}
                      </span>  {" "} à l'étape suivante ?
                    </p>
                  )
                ) : (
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
                        onClick={() => mutate()}
                        className="bg-[#01e641] text-primary py-3 px-3 rounded-md uppercase text-[14px] font-montserrat font-semibold "
                      >
                        Valider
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
