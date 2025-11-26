"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useUserSelected } from "@/store/user-selected";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@nextui-org/modal";
import PDFViewer from "@/app/components/commons/pdf-viewer";
import TextFileReader from "@/app/components/commons/text-viewer";
import { PhotoView } from "react-photo-view";
import ValidateButton from "./validate-button";
import RejectionButton from "./rejection-button";
import ModificationButton from "./modification-button";
import ValidationAndUploadButton from "./validate-upload-autorisation"
import { useSession } from "next-auth/react";
import dayjs from "dayjs";
import { IoFileTrayOutline } from "react-icons/io5";

// import { Stage } from "@/store/user-selected";
// import { Application } from "@/store/user-selected";

export default function Action() {
  const { application } = useUserSelected();
  // const [application, setapplication] = useState<Application>(applicationGet);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { data: session } = useSession();
  const [fileSelected, setFileSelected] = useState<null | {
    file: string;
    ext: string;
    fileName: string;
    url: string;
  }>(null);
  const extractFileNameAndExtension = (url: string) => {
    // Utiliser URL pour extraire la dernière partie après le dernier '/'
    const fileName = url?.substring(url?.lastIndexOf("/") + 1);

    // Séparer le nom du fichier et l'extension
    const lastDotIndex = fileName.lastIndexOf(".");
    const name = fileName.substring(0, lastDotIndex);
    const extension = fileName.substring(lastDotIndex + 1);

    return { name, extension };
  };

  const downloadRemoteFile = async (file: { url: string; name: string }) => {
    try {
      // Fetch le fichier distant
      const response = await fetch(file.url);

      // Vérifiez que la requête a réussi
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      // Créez un blob avec le contenu du fichier
      const blob = await response.blob();

      // Créez un lien pour télécharger le blob
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = file.name;

      // Append le lien dans le document, cliquez dessus, puis retirez-le
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Libérez l'objet URL
      window.URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  const filteredData = application?.stages?.filter(
    (item) => item?.comment !== null
  );

  const baseUrlEnv = `${process.env.NEXT_PUBLIC_BACKEND_URL}`;

  const verifyAndReplaceBaseUrl = (fileUrl: string) => {
    const parsedUrl = new URL(fileUrl); // Parse l'URL du fichier
    const baseUrlFile = `${parsedUrl.protocol}//${parsedUrl.host}`; // Extraire la base de l'URL du fichier


    if (baseUrlFile !== baseUrlEnv) {
      // Enlever le slash à la fin de baseUrlEnv s'il existe
      const cleanedBaseUrlEnv = baseUrlEnv.endsWith("/")
        ? baseUrlEnv.slice(0, -1)
        : baseUrlEnv;

      // Enlever le slash au début du chemin de fichier s'il existe
      const cleanedPath = parsedUrl.pathname.startsWith("/")
        ? parsedUrl.pathname.slice(1)
        : parsedUrl.pathname;

      // Reconstruire l'URL correcte
      const newUrl = `${cleanedBaseUrlEnv}/api/${cleanedPath}`;
      console.log(newUrl);

      return newUrl;
    }

    return fileUrl; // Si la base URL correspond, on retourne l'URL d'origine
  };

  // console.log(
  //   verifyAndReplaceBaseUrl(
  //     "https://dashboard-eau.fathadgroup.com/api/file/1-5621.pdf"
  //   )
  // );
  // console.log(application?.lastStage);
  // console.log(application);

  return (
    <>
      <div className=" w-[400px] ">
        <div className="container mx-auto py-6 mb-4">
          <div>
            <div className="w-full h-[124px] py-4 mb-3 bg-white rounded-sm border border-slate-200 flex-col justify-center items-center gap-3 inline-flex">
              <div className="w-12 h-12 flex justify-center items-center ">
                {/* <Image
                  className=" object-contain object-center "
                  src="/inbox.svg"
                  alt="inbox"
                  priority
                  fill={true}
                /> */}
                <IoFileTrayOutline size={38} />
              </div>
              <div className="flex-col justify-start items-center gap-1 flex">
                <div className="w-full text-center text-neutral-950 text-base font-normal font-montserrat leading-normal">
                  Fichier déposé
                </div>
              </div>
            </div>

            {(application?.files === null ||
              application?.files?.length == 0) && (
                <div className="w-full h-[124px] py-2 my-3 text-center text-neutral-950 text-base font-normal font-montserrat leading-normal flex justify-center items-center bg-white rounded-sm border border-slate-200">
                  Pas de fichier déposé
                </div>
              )}

            {application?.files &&
              application?.files.map((file, index) => (
                <div
                  key={"file" + index}
                  className="list bg-[#FAFAFA] shadow p-4 rounded-lg my-6"
                >
                  <p className="flex space-x-2 items-center">
                    <span className="text-[#1B4176]">
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth={0}
                        viewBox="0 0 24 24"
                        height="1.3em"
                        width="1.3em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M14.8287 7.75737L9.1718 13.4142C8.78127 13.8047 8.78127 14.4379 9.1718 14.8284C9.56232 15.219 10.1955 15.219 10.586 14.8284L16.2429 9.17158C17.4144 8.00001 17.4144 6.10052 16.2429 4.92894C15.0713 3.75737 13.1718 3.75737 12.0002 4.92894L6.34337 10.5858C4.39075 12.5384 4.39075 15.7042 6.34337 17.6569C8.29599 19.6095 11.4618 19.6095 13.4144 17.6569L19.0713 12L20.4855 13.4142L14.8287 19.0711C12.095 21.8047 7.66283 21.8047 4.92916 19.0711C2.19549 16.3374 2.19549 11.9053 4.92916 9.17158L10.586 3.51473C12.5386 1.56211 15.7045 1.56211 17.6571 3.51473C19.6097 5.46735 19.6097 8.63317 17.6571 10.5858L12.0002 16.2427C10.8287 17.4142 8.92916 17.4142 7.75759 16.2427C6.58601 15.0711 6.58601 13.1716 7.75759 12L13.4144 6.34316L14.8287 7.75737Z" />
                      </svg>
                    </span>
                    <span className="text-[#0C0C0D] break-all font-semibold text-[20px]">
                      {/* fichier.png */}
                      {
                        extractFileNameAndExtension(
                          verifyAndReplaceBaseUrl(file)
                        ).name
                      }
                      .
                      {
                        extractFileNameAndExtension(
                          verifyAndReplaceBaseUrl(file)
                        ).extension
                      }
                    </span>
                  </p>

                  <div className="text-[#1B4176] flex space-x-4 items-center my-5">
                    {["pdf", "txt"].includes(
                      extractFileNameAndExtension(
                        file
                      ).extension.toLocaleLowerCase()
                    ) ? (
                      <button
                        onClick={() => {
                          onOpen(),
                            setFileSelected({
                              fileName: extractFileNameAndExtension(file).name,
                              ext: extractFileNameAndExtension(file).extension,
                              file:
                                extractFileNameAndExtension(file).name +
                                "." +
                                extractFileNameAndExtension(file).extension,
                              url: verifyAndReplaceBaseUrl(file),
                            });
                        }}
                        className="flex space-x-2 items-center"
                      >
                        <span>
                          <svg
                            stroke="currentColor"
                            fill="none"
                            strokeWidth={2}
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                            height="1.3em"
                            width="1.3em"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                            />
                          </svg>
                        </span>
                        <span className="text[13px] font-semibold">Aperçu</span>
                      </button>
                    ) : ["jpg", "jpeg", "png"].includes(
                      extractFileNameAndExtension(
                        file
                      ).extension.toLocaleLowerCase()
                    ) ? (
                      <PhotoView src={verifyAndReplaceBaseUrl(file)}>
                        <div className="flex space-x-2 cursor-pointer items-center">
                          <span>
                            <svg
                              stroke="currentColor"
                              fill="none"
                              strokeWidth={2}
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              height="1.3em"
                              width="1.3em"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                              />
                            </svg>
                          </span>
                          <span className="text[13px] font-semibold">
                            Aperçu
                          </span>
                        </div>
                      </PhotoView>
                    ) : null}

                    <button
                      onClick={() =>
                        downloadRemoteFile({
                          url: verifyAndReplaceBaseUrl(file),
                          name:
                            extractFileNameAndExtension(file).name +
                            "." +
                            extractFileNameAndExtension(file).extension,
                        })
                      }
                      className="flex space-x-2 items-center"
                    >
                      <span>
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          strokeWidth={0}
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                          height="1.3em"
                          width="1.3em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fillRule="evenodd"
                            d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                      <span className="text[13px] font-semibold">
                        Télécharger
                      </span>
                    </button>
                  </div>
                </div>
              ))}

            {application?.officialDocument &&

              <>

                <div className="w-full h-[124px] py-4 mb-3 bg-white rounded-sm border border-slate-200 flex-col justify-center items-center gap-3 inline-flex">
                  <div className="w-12 h-12 flex justify-center items-center ">
                    <IoFileTrayOutline size={38} />
                  </div>
                  <div className="flex-col justify-start items-center gap-1 flex">
                    <div className="w-full text-center text-neutral-950 text-base font-normal font-montserrat leading-normal">
                      Document officiel
                    </div>
                  </div>
                </div>

                <div
                  className="list bg-[#FAFAFA] shadow p-4 rounded-lg my-6"
                >
                  <p className="flex space-x-2 items-center">
                    <span className="text-[#1B4176]">
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth={0}
                        viewBox="0 0 24 24"
                        height="1.3em"
                        width="1.3em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M14.8287 7.75737L9.1718 13.4142C8.78127 13.8047 8.78127 14.4379 9.1718 14.8284C9.56232 15.219 10.1955 15.219 10.586 14.8284L16.2429 9.17158C17.4144 8.00001 17.4144 6.10052 16.2429 4.92894C15.0713 3.75737 13.1718 3.75737 12.0002 4.92894L6.34337 10.5858C4.39075 12.5384 4.39075 15.7042 6.34337 17.6569C8.29599 19.6095 11.4618 19.6095 13.4144 17.6569L19.0713 12L20.4855 13.4142L14.8287 19.0711C12.095 21.8047 7.66283 21.8047 4.92916 19.0711C2.19549 16.3374 2.19549 11.9053 4.92916 9.17158L10.586 3.51473C12.5386 1.56211 15.7045 1.56211 17.6571 3.51473C19.6097 5.46735 19.6097 8.63317 17.6571 10.5858L12.0002 16.2427C10.8287 17.4142 8.92916 17.4142 7.75759 16.2427C6.58601 15.0711 6.58601 13.1716 7.75759 12L13.4144 6.34316L14.8287 7.75737Z" />
                      </svg>
                    </span>
                    <span className="text-[#0C0C0D] break-all font-semibold text-[20px]">
                      Autorisation
                    </span>
                  </p>

                  <div className="text-[#1B4176] flex space-x-4 items-center my-5">
                    {["pdf", "txt"].includes(
                      extractFileNameAndExtension(
                        application?.officialDocument
                      ).extension.toLocaleLowerCase()
                    ) ? (
                      <button
                        onClick={() => {
                          onOpen(),
                            setFileSelected({
                              fileName: extractFileNameAndExtension(application?.officialDocument).name,
                              ext: extractFileNameAndExtension(application?.officialDocument).extension,
                              file:
                                extractFileNameAndExtension(application?.officialDocument).name +
                                "." +
                                extractFileNameAndExtension(application?.officialDocument).extension,
                              url: verifyAndReplaceBaseUrl(application?.officialDocument),
                            });
                        }}
                        className="flex space-x-2 items-center"
                      >
                        <span>
                          <svg
                            stroke="currentColor"
                            fill="none"
                            strokeWidth={2}
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                            height="1.3em"
                            width="1.3em"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                            />
                          </svg>
                        </span>
                        <span className="text[13px] font-semibold">Aperçu</span>
                      </button>
                    ) : ["jpg", "jpeg", "png"].includes(
                      extractFileNameAndExtension(
                        application?.officialDocument
                      ).extension.toLocaleLowerCase()
                    ) ? (
                      <PhotoView src={verifyAndReplaceBaseUrl(application?.officialDocument)}>
                        <div className="flex space-x-2 cursor-pointer items-center">
                          <span>
                            <svg
                              stroke="currentColor"
                              fill="none"
                              strokeWidth={2}
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              height="1.3em"
                              width="1.3em"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                              />
                            </svg>
                          </span>
                          <span className="text[13px] font-semibold">
                            Aperçu
                          </span>
                        </div>
                      </PhotoView>
                    ) : null}

                    <button
                      onClick={() =>
                        downloadRemoteFile({
                          url: verifyAndReplaceBaseUrl(application?.officialDocument),
                          name:
                            extractFileNameAndExtension(application?.officialDocument).name +
                            "." +
                            extractFileNameAndExtension(application?.officialDocument).extension,
                        })
                      }
                      className="flex space-x-2 items-center"
                    >
                      <span>
                        <svg
                          stroke="currentColor"
                          fill="currentColor"
                          strokeWidth={0}
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                          height="1.3em"
                          width="1.3em"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fillRule="evenodd"
                            d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                      <span className="text[13px] font-semibold">
                        Télécharger
                      </span>
                    </button>
                  </div>
                </div>

              </>

            }

            {["REQUESTED", null, undefined].includes(application?.status) && (

              <>
                {application?.lastStage == null && session?.user?.roles?.includes("SECRETARY") &&
                  <div className="flex flex-col space-y-4">
                    <ValidateButton />
                    <ModificationButton />
                  </div>
                }

                {application?.lastStage?.name == "SECRETARY" && session?.user?.roles?.includes("SECRETARY") &&
                  <div className="flex flex-col space-y-4">
                    <ValidateButton />
                    <ModificationButton />
                  </div>
                }

                {application?.lastStage?.name == "COMITY" && session?.user?.roles?.includes("COMITY") &&
                  <div className="flex flex-col space-y-4">
                    <ValidateButton />
                    <ModificationButton />
                    <RejectionButton />
                  </div>
                }

                {application?.lastStage?.name == "DIRECTION" && session?.user?.roles?.includes("DIRECTION") &&
                  <div className="flex flex-col space-y-4">
                    <ValidateButton />
                    {/* <ModificationButton />
                    <RejectionButton /> */}
                  </div>
                }

                {application?.lastStage?.name == "MINISTRY" && session?.user?.roles?.includes("MINISTRY") &&
                  <div className="flex flex-col space-y-4">
                    <ValidationAndUploadButton />
                  </div>
                }

              </>

            )}


            {filteredData && filteredData?.length > 0 && (
              <div className=" w-full min-h-[100px] bg-white border p-2 border-slate-200 mt-6 rounded-md ">
                <div className="text-zinc-400 mt-2 mb-3 text-base font-semibold font-montserrat uppercase">
                  Commentaires
                </div>

                {filteredData?.map((item, key) => (
                  <div
                    key={"comment" + key}
                    className=" w-full flex border-b-1 mt-3 pb-2 "
                  >
                    <div className="flex-none ">
                      <div className="w-[42px] h-[42px] rounded-full relative">
                        <Image
                          className=" object-cover object-top "
                          src="/fe214ff6c33646ebd3e990e7545835dc.png"
                          alt="avatar"
                          priority
                          fill={true}
                        />
                      </div>
                    </div>
                    <div className="ml-2 flex flex-1 flex-col overflow-hidden">
                      <div className="flex w-full justify-between items-center">
                        <span className="font-medium">
                          {item?.user?.firstName + " " + item?.user?.lastName}
                        </span>
                        <div className="ml-auto text-xs text-slate-400">
                          {dayjs(item?.createdAt).fromNow()}
                        </div>
                      </div>
                      <div className="w-full text-slate-500 mt-0.5">
                        {item?.comment}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <Modal
        backdrop="blur"
        isDismissable={false}
        size="5xl"
        isOpen={isOpen}
        onClose={onClose}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                {fileSelected?.file}
              </ModalHeader>
              <ModalBody>
                {fileSelected && ["pdf"].includes(fileSelected.ext) && (
                  <PDFViewer pdfUrl={fileSelected.url} />
                )}
                {fileSelected && ["txt"].includes(fileSelected.ext) && (
                  <TextFileReader pdfUrl={fileSelected.url} />
                )}
              </ModalBody>{" "}
              {/* <ModalFooter>
                <button color="danger" onClick={onClose}>
                  Close
                </button>
                <button color="primary" onClick={onClose}>
                  Action
                </button>
              </ModalFooter> */}
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
