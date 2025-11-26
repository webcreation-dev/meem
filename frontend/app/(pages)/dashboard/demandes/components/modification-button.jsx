"use client";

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
import { useSession } from "next-auth/react";

export default function ModificationButton() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { application, setApplication } = useUserSelected();
  const queryClient = useQueryClient();
  const [comment, setcomment] = useState(false);
  const [commentText, setcommentText] = useState("");
  const { data:userData } = useSession();

  const { mutate, isPending, isSuccess, reset } = useMutation({
    mutationFn: async () => {
      return ApiClient.service.applicationChangeDecision(
        application?.application_id,
        "UPDATED",
        commentText
      );
    },
    gcTime: 0,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["getServices"] });
      toast.success("Vous avez renvoyé cette demande pour modification.", {position: "top-right", duration: 3000});
      // delete data.application;
      // delete data.user;
      // const newStage = data;
      // console.log(data);

      const newStage = (commentText || commentText.length > 0) ?  {
        ...application?.lastStage,
        comment: commentText,
        user: {
          firstName: userData?.user?.firstName,
          lastName: userData?.user?.lastName,
          ...userData?.user
        }
      } : {
        ...application?.lastStage,
        comment: null,
        user: null
      }
      
      if (application?.id) {
        setApplication({
          ...application,
          status: "UPDATED",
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
        //   href={`/dashboard/demandes/${idservice}/renvoie`}
        className="bg-[#FEC57B] text-[#1B4176] px-[40px] uppercase hover:opacity-80 duration-200 transition-all py-[18px] w-full flex justify-center rounded-[10px] text-[16px] font-semibold"
      >
        renvoyer pour modification
      </button>
      <Modal
        // backdrop="blur"
        isDismissable={!isPending}
        // size="5xl"
        size="xl"
        isOpen={isOpen}
        onClose={() => {
          onClose();
          setcomment(false);
          setcommentText(null);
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
                    (isSuccess ? "text-[#fff]" : "text-[#0c0c0d]")
                  }
                >
                  {isSuccess
                    ? "Redirection"
                    : comment
                    ? "Ajouter un commentaire"
                    : "Demande de modification"}
                </ModalHeader>
              )}
              <ModalBody className=" w-full min-h-[170px] flex ite ">
                {!isPending ? (
                  isSuccess ? (
                    <div className=" flex flex-1 flex-col justify-center items-center ">
                      <p className="text-base font-semibold font-montserrat text-white uppercase">
                        Votre demande de modification a été transmise
                      </p>
                    </div>
                  ) : comment ? (
                    <div className="container mx-auto py-6 mb-4">
                      <div className="w-full h-[474px] pt-4 pb-10 rounded-[10px] border border-slate-500 flex-col gap-[25px]">
                        <div className="text-zinc-400 px-4 text-base font-semibold font-montserrat uppercase">
                          Commentaires
                        </div>
                        <textarea
                          onChange={(e) => setcommentText(e.target.value)}
                          value={commentText || ""}
                          className=" flex flex-1 h-full resize-none focus:outline-none bg-transparent py-5 font-montserrat text-base px-4 w-full "
                        ></textarea>
                      </div>
                    </div>
                  ) : (
                    <p className="text-base font-semibold font-montserrat text-[#0c0c0d] uppercase">
                      êtes vous sûr(e) de vouloir renvoyer pour modification cette demande {" "}
                      <span className=" text-primary ">
                        n° {application?.application_ref}
                      </span>  {" "} ?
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
                        onClick={() => {
                          comment ? mutate() : setcomment(true);
                        }}
                        className="bg-[#fec57b] text-primary py-3 px-3 rounded-md uppercase text-[14px] font-montserrat font-semibold "
                      >
                        {comment ? "Envoyer la note" : "confirmer et envoyer"}
                      </button>
                      <button
                        className="text-primary py-3 px-3 rounded-md uppercase text-[14px] font-montserrat font-semibold "
                        onClick={() => {
                          comment ? setcomment(false) : onClose();
                        }}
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
