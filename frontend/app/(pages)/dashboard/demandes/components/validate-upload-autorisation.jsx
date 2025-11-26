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
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export default function ValidationAndUploadButton() {

  const { isOpen, onOpen, onClose } = useDisclosure();
  const { application, setApplication } = useUserSelected();
  const queryClient = useQueryClient();
  const { data:userData } = useSession();

  const schema = z.object({
    file:  z
    .custom((value) => value && value.length > 0, "Le fichier est requis")
    .refine((files) => files.length === 1, {
      message: "Veuillez sélectionner un seul fichier.",
    }),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const { mutate:mutate2, isPending:isPending2, isSuccess:isSuccess2, reset:reset2 } = useMutation({
    mutationFn: async (data) => {
        return ApiClient.service.uploadOfficialDoc(data);
    },
    gcTime: 0,
    onSuccess: (data) => {
        queryClient.invalidateQueries({ queryKey: ["getServices"] });
      toast.success("Vous avez valider et uploader l'autorisation avec succès", {position: "top-right", duration: 3000});

        if (application?.id) {
            setApplication({
              ...application,
              status: "ISSUED"
            });
        }
    },
    onError: () => {
      toast.error("Une erreur est survenue lors de l'upload de l'autorisation");
    },
  });

  const { mutate, isPending, isSuccess, reset } = useMutation({
    mutationFn: async (data) => {
        return ApiClient.service.uploadFile(data);
    },
    gcTime: 0,
    onSuccess: (data) => {
        mutate2({
            application_ref: application.application_ref,
            document: data.url
        })

    },
    onError: () => {
      toast.error("Une erreur est survenue lors de l'upload de l'autorisation");
    },
  });

  const onSubmit = (data) => {
    mutate(data);
  }

  return (
    <>
      <button
        onClick={onOpen}
        //   href={`/dashboard/demandes/${idservice}/renvoie`}
        className="bg-[#01E742] text-[#1B4176] px-[40px] uppercase hover:opacity-80 duration-200 transition-all py-[18px] w-full flex justify-center rounded-[10px] text-[16px] font-semibold"
      >
        Valider et Uploader l'autorisation
      </button>
      <Modal
        // backdrop="blur"
        isDismissable={!isPending || !isPending2}
        // size="5xl"
        size="xl"
        isOpen={isOpen}
        onClose={() => {
          onClose();
          reset();
          reset2()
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
              {(!isPending || !isPending2) && (
                <ModalHeader
                  className={
                    "flex flex-col gap-1 text-[13px] font-montserrat font-semibold " +
                    ((isSuccess && isSuccess2) ? "text-[#fff]" : "text-[#0c0c0d]")
                  }
                >
                  {(isSuccess && isSuccess2)
                    ? ""
                    : "Valider et uploader l'autorisation"}
                </ModalHeader>
              )}
              <ModalBody className=" w-full min-h-[170px] flex ite ">
                {(!isPending || !isPending2) ? (
                  (isSuccess && isSuccess2) ? (
                    <div className=" flex flex-1 flex-col justify-center items-center ">
                      <p className="text-base font-semibold font-montserrat text-white uppercase">
                        L'autorisation à été transmise avec succès
                      </p>
                    </div>
                  ) :  (
                    <div>
                        <p className="text-base font-semibold font-montserrat text-[#0c0c0d] uppercase">
                        êtes vous sûr(e) de vouloir valider le demande {" "}
                        <span className=" text-primary ">
                            n° {application?.application_ref} 
                        </span> {" "} et d'uploder l'autorisation ?
                        </p>
                        <div className=" mt-5 flex flex-col " >
                            <label className="text-base mb-3 font-semibold font-montserrat text-[#0c0c0d] uppercase" htmlFor="file">Veuillez sélectionner l'autorisation :</label>
                            <input
                                type="file"
                                id="file"
                                {...register("file")}
                                accept=".jpg,.png,.pdf" // Optionnel : Filtrer les types de fichiers
                            />
                            {errors?.file && <p>{errors?.file?.message}</p>}
                        </div>
                    </div>
                  )
                ) : (
                  <div className=" flex flex-1 flex-col justify-center items-center ">
                    <Spinner size="lg" color="default" />
                  </div>
                )}
              </ModalBody>{" "}
              {(!isPending || !isPending2) && (
                <ModalFooter>
                  {!isSuccess2 ? (
                    <>
                      <button
                        onClick={handleSubmit(onSubmit)}
                        disabled={!isValid}
                        className="bg-[#01E742] disabled:bg-slate-200 disabled:text-slate-700 text-primary py-3 px-3 rounded-md uppercase text-[14px] font-montserrat font-semibold "
                      >
                        valider et uploader
                      </button>
                      <button
                        className="text-primary py-3 px-3 rounded-md uppercase text-[14px] font-montserrat font-semibold "
                        onClick={() => {
                          onClose();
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
