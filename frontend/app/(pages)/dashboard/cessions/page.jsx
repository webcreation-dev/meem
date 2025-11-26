"use client";

import React, { use, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import Link from "next/link";
import LinearProgress from "@mui/material/LinearProgress";
import { Pagination, PaginationItemType } from "@nextui-org/pagination";
import { ChevronIcon } from "@/app/components/commons/chevron-icon";
import { useQuery } from "@tanstack/react-query";
import cn from "classnames";
import { ApiClient } from "@/client-api";
import dayjs from "dayjs";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@nextui-org/dropdown";
import { IoIosArrowDown } from "react-icons/io";
import { useUserSelected } from "@/store/user-selected";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@nextui-org/modal";
import { Spinner } from "@nextui-org/spinner";
// import toast from "react-hot-toast";
// import { departementsBenin } from "@/utils";

import { DateRangePicker } from "@nextui-org/date-picker";
import { useSearch } from "@/store/search-bar";
// import * as XLSX from "xlsx";

export default function Page(
  { searchParams }
) {
  const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure();
  const { searchKey } = useSearch();
  const { setApplication } = useUserSelected();

  const {status} = use(searchParams);

  const renderItem = ({
    ref,
    key,
    value,
    isActive,
    onNext,
    onPrevious,
    setPage,
    className,
  }) => {
    if (value === PaginationItemType.NEXT) {
      return (
        <button
          key={key}
          className={cn(
            className,
            "bg-default-200/50 !min-w-[100px] h-8 !flex !flex-row ml-4 "
          )}
          onClick={onNext}
        >
          <div className="text-zinc-600 text-base font-medium font-montserrat leading-none tracking-wide">
            Suivant
          </div>
          <ChevronIcon className="rotate-180 text-zinc-600 " />
        </button>
      );
    }

    if (value === PaginationItemType.PREV) {
      return (
        <button
          key={key}
          className={cn(
            className,
            "bg-default-200/50 !min-w-[120px] h-8 !flex !flex-row mr-4 "
          )}
          onClick={onPrevious}
        >
          <ChevronIcon className=" text-zinc-600 " />
          <div className="text-zinc-600 text-base font-medium font-montserrat leading-none tracking-wide">
            Précédent
          </div>
        </button>
      );
    }

    if (value === PaginationItemType.DOTS) {
      return (
        <button key={key} className={cn(className, "!text-zinc-600")}>
          ...
        </button>
      );
    }

    // cursor is the default item
    return (
      <button
        ref={ref}
        key={key}
        className={cn(
          "font-montserrat text-sky-900 mx-2 ",
          isActive &&
            "w-[42px] h-10 bg-slate-300 border-2 flex justify-center items-center rounded-none border-slate-300"
        )}
        onClick={() => setPage(value)}
      >
        {value}
      </button>
    );
  };

  const columns = [
    {
      field: "role",
      headerName: "ID E-DEMANDE",
      flex: 1,
      minWidth: 170,
      sortable: false,
      hideSortIcons: true,
      disableColumnMenu: true,
      renderHeader: () => (
        <div className="text-black text-[13px] font-medium font-montserrat ">
          ID E-DEMANDE
        </div>
      ),
      renderCell: (params) => {
        return (
          <div className=" flex h-full items-center flex-1 ">
            <div className="text-neutral-950 text-base font-medium font-montserrat uppercase">
              {params.row.application_ref}
            </div>
          </div>
        );
      },
    },

    {
      field: "demandeTitre",
      headerName: "TITRE DE LA DEMANDE",
      flex: 1.2,
      minWidth: 170,
      sortable: false,
      hideSortIcons: true,
      disableColumnMenu: true,
      renderHeader: (params) => (
        <div className="text-black text-[13px] font-medium font-montserrat ">
          STATUT
        </div>
      ),
      renderCell: (row) => {
        return (
          <div className=" flex h-full items-center flex-1 ">
            {row?.row?.status === "REQUESTED" || !row?.row?.status ? (
              <div className="w-[104px] h-10 p-2 bg-sky-900 rounded-lg justify-center items-center gap-2 inline-flex">
                <div className="text-white text-[10px] font-semibold font-montserrat uppercase ">
                  SOUMIS
                </div>
              </div>
            ) : row?.row?.status === "PENDING" ? (
              <div className="w-[104px] h-10 p-2 bg-[#FEC57B] rounded-lg justify-center items-center gap-2 inline-flex">
                <div className="text-[#1B4176] text-[10px] font-semibold font-montserrat uppercase ">
                  ATTENTE DE PAIEMENT
                </div>
              </div>
            ) : row?.row?.status === "COMPLETED" ? (
              <div className="w-[104px] h-10 p-2 bg-[#01E641] rounded-lg justify-center items-center gap-2 inline-flex">
                <div className="text-[#1B4176] text-[10px] font-semibold font-montserrat uppercase ">
                  PAYÉ
                </div>
              </div>
            ) : null}
          </div>
        );
      },
    },

    {
      field: "nom",
      headerName: "DEMANDEUR",
      flex: 1.2,
      minWidth: 170,
      sortable: true,
      valueGetter: (_, params) => {
        return params?.nom + " " + params?.prenom
      },
      // hideSortIcons: true,
      disableColumnMenu: true,
      renderHeader: (params) => (
        <div className="text-black text-[13px] font-medium font-montserrat ">
          DEMANDEUR
        </div>
      ),
      renderCell: (params) => {
        return (
          <div className=" flex h-full items-center flex-1 ">
            <div className="text-neutral-950 text-base font-medium font-montserrat uppercase">
              {params?.row?.nom+" "+params?.row?.prenom}
            </div>
          </div>
        );
      },
    },

    {
      field: "description",
      headerName: "DESCRIPTION",
      flex: 1.2,
      minWidth: 170,
      sortable: false,
      // hideSortIcons: true,
      disableColumnMenu: true,
      renderHeader: () => (
        <div className="text-black text-[13px] font-medium font-montserrat ">
          DESCRIPTION
        </div>
      ),
      renderCell: (params) => {
        return (
          <div className=" flex h-full items-center flex-1 ">
            <div className="text-neutral-950 line-clamp-3 text-base font-medium font-montserrat uppercase">
              {params?.row?.description}
            </div>
          </div>
        );
      },
    },

    {
      field: "demandeDate",
      headerName: "DATE DE DEMANDE",
      flex: 1.2,
      minWidth: 170,
      sortable: true,
      disableColumnMenu: true,
      type: 'date',
      valueGetter: (_, params) => {
        return dayjs(params?.updatedAt).toDate()
      },
      renderHeader: (params) => (
        <div className="text-black text-[13px] font-medium font-montserrat ">
          DATE DE DEMANDE
        </div>
      ),
      renderCell: (params) => {
        return (
          <div className=" flex h-full items-center flex-1 ">
            <div className="text-neutral-950 text-base font-medium font-montserrat uppercase">
              {dayjs(params?.row?.createdAt).format("YYYY-MM-DD")}
            </div>
          </div>
        );
      },
    },

    {
      field: "montant",
      headerName: "Montant",
      flex: 0.6,
      minWidth: 100,
      sortable: true,
      // hideSortIcons: true,
      disableColumnMenu: true,
      renderHeader: (params) => (
        <div className="text-black text-[13px] font-medium font-montserrat ">
          MONTANT
        </div>
      ),
      renderCell: (params) => {
        return (
          <div className=" flex h-full items-center flex-1 ">
            <div className="text-neutral-950 text-base font-medium font-montserrat uppercase">
              {params?.row?.amount + " FCFA"}
            </div>
          </div>
        );
      },
    },

    {
      field: "action",
      headerAlign: "right",
      headerName: "",
      flex: 1,
      minWidth: 170,
      sortable: false,
      hideSortIcons: true,
      disableColumnMenu: true,
      renderCell: (params) => {
        return (
          <div className=" flex h-full items-center flex-1 justify-center ">
            <Link
              href={"/dashboard/cessions/" + params.row.application_ref}
              scroll={true}
              onClick={() => setApplication(params.row)}
              className="h-9 p-2.5 bg-slate-200 rounded-[7px] shadow justify-start items-start gap-2.5 inline-flex"
            >
              <div className="text-sky-900 text-[13px] font-semibold font-montserrat ">
                Voir les détails
              </div>
            </Link>
          </div>
        );
      },
    },
  ];

  // const [filter, setFilter] = useState(null);
  const [page, setPage] = useState(1);
  const [selectedKeys, setSelectedKeys] = React.useState(
    status?.length > 0 ? status : null
  );
  // const [selectedKeysDep, setSelectedKeysDep] = React.useState(null);
  const [date, setDate] = React.useState({
    start: null,
    end: null,
  });

  // async function fetchAllData() {
  //   let allData = [];
  //   let currentPage = 1;
  //   let hasMoreData = true;
  //   let expotedbymail = false;

  //   while (hasMoreData) {
  //     const response = await ApiClient.service.getAllService(
  //       currentPage,
  //       100,
  //       null,
  //       null,
  //       null,
  //       date
  //     );

  //     const data = response?.items; // Ajustez selon la structure de votre API

  //     if (response?.items) {
  //       if (response?.meta?.totalItems <= 300) {
  //         allData = allData.concat(
  //           data.map((item) => {
  //             return {
  //               "ID E-DEMANDE": item.application_id,
  //               "TITRE DE LA DEMANDE":
  //                 item.type_demande === "AUTORISATION"
  //                   ? "Demande d'autorisation de réalisation"
  //                   : item.type_demande === "EXPLOITATION"
  //                   ? "demande d'autorisation d'exploitation"
  //                   : null,
  //               "DATE DE DEMANDE": dayjs(item?.createdAt).format("YYYY-MM-DD"),
  //               "DATE DE MISE À JOUR": dayjs(item.updatedAt).format(
  //                 "YYYY-MM-DD"
  //               ),
  //               STATUT:
  //                 item?.status === "REQUESTED" || !item?.status
  //                   ? "En cours"
  //                   : item?.status === "UPDATED"
  //                   ? "RENVOYÉ"
  //                   : item?.status === "ISSUED"
  //                   ? "VALIDÉ"
  //                   : item?.status === "REJECTED"
  //                   ? "REJETÉ"
  //                   : null,
  //               "NOM ENTREPRISE": item.nom_structure,
  //               "NOM PROMOTEUR": item.nom,
  //               "PRENOM PROMOTEUR": item.prenom,
  //               EMAIL: item.email,
  //               "NUMERO DE TELEPHONE": item.numero_telephone,
  //               COMMUNE: item.commune,
  //               ARRONDISSEMENT: item.arrondissement,
  //               "VILLAGE/QUARTIER": item.village_quartier,
  //             };
  //           })
  //         );
  //         hasMoreData = response.meta.currentPage < response.meta.totalPages; // Si `next` est null, c’est la dernière page
  //         currentPage++;
  //       } else {
  //         hasMoreData = false;
  //         expotedbymail = true;
  //         await ApiClient.service.dowloadService();
  //         // generate send to mail
  //       }
  //     } else {
  //       throw new Error();
  //     }
  //   }

  //   return expotedbymail ? expotedbymail : allData;
  // }

  // const handleExport = async () => {
  //   try {
  //     onOpen();
  //     const data = await fetchAllData();

  //     // Transformez les données en une feuille de calcul
  //     if (Array.isArray(data)) {
  //       const worksheet = XLSX.utils.json_to_sheet(data);
  //       const workbook = XLSX.utils.book_new();
  //       XLSX.utils.book_append_sheet(workbook, worksheet, "Data");
  //       // Créez un fichier Excel
  //       XLSX.writeFile(workbook, "exported_data.xlsx");
  //       onClose();
  //       toast.success("Fichier exporté avec succès", { duration: 6000 });
  //     } else {
  //       onClose();
  //       toast.success("Le fichier vous sera envoyé par mail dans un instant", {
  //         duration: 6000,
  //       });
  //     }
  //   } catch (error) {
  //     // console.error("Erreur lors de l'exportation des données :", error);
  //     onClose();
  //     toast.error("Une erreur s'est produite lors de l'export", {
  //       duration: 6000,
  //     });
  //   }
  // };

  const {
    isLoading,
    refetch,
    data: dataGetCession,
    isError,
  } = useQuery({
    queryKey: ["getCessions", page, 25, date, selectedKeys, searchKey],
    queryFn: async ({ queryKey }) => {
      if (searchKey && searchKey?.trim()?.length > 0) {
        return ApiClient.service.getAllCessionSearch(
          queryKey[1],
          queryKey[2],
          queryKey[5]
        );
      }
      return ApiClient.service.getAllCession(
        queryKey[1],
        queryKey[2],
        queryKey[3],
        queryKey[4],
      );
    },
    // onSuccess: (data) => {
    //   console.log(data.meta);
    // },
    enabled: true,
    staleTime: 10 * 60 * 1000,
  });

  return (
    <div className=" w-full flex-col flex ">
      <div className=" w-full flex px-6 flex-col items-center gap-y-3 pt-8 ">
        {/* plus de filtre */}
        <div className=" w-full flex px-6 flex-row flex-wrap items-center gap-3 mt-4 ">
          <div className="text-[#1b4176] text-base font-semibold font-montserrat ">
            TOTAL : {!isLoading ? dataGetCession?.meta?.totalItems || 0 : "..."}
          </div>

          <Dropdown>
            <DropdownTrigger>
              {/* <Button variant="bordered" className="capitalize">
                {selectedValue}
              </Button> */}
              <div className="px-3 cursor-pointer py-2.5 justify-start items-center gap-1.5 inline-flex">
                <div className="text-[#1b4176] text-base font-semibold font-montserrat ">
                  Afficher :{" "}
                  {selectedKeys === null
                    ? "Tous les statuts"
                    : selectedKeys === "REQUESTED"
                    ? "Soumis"
                    : selectedKeys === "PENDING"
                    ? "Attente de paiement"
                    : selectedKeys === "COMPLETED"
                    ? "Payé"
                    : null}
                </div>
                <div className="w-[18px] h-[18px] justify-center items-center flex">
                  <IoIosArrowDown className="text-[#1b4176]" />
                </div>
              </div>
            </DropdownTrigger>
            <DropdownMenu
              aria-label="Single selection example"
              variant="flat"
              disallowEmptySelection
              selectionMode="single"
              selectedKeys={selectedKeys ? selectedKeys : "tous"}
              onSelectionChange={({ currentKey }) => {
                currentKey === "tous"
                  ? setSelectedKeys(null)
                  : setSelectedKeys(currentKey);
              }}
            >
              <DropdownItem key="tous">Tous les statuts</DropdownItem>
              <DropdownItem key="REQUESTED">Soumis</DropdownItem>
              <DropdownItem key="PENDING">Attente de paiement</DropdownItem>
              <DropdownItem key="COMPLETED">Payé</DropdownItem>
            </DropdownMenu>
          </Dropdown>

          <DateRangePicker
            label="Date de demande"
            // description="Please enter your stay duration"
            className="max-w-xs"
            visibleMonths={2}
            classNames={{
              base: "",
              // input: "bg-red-500",
              inputWrapper: "bg-[#ffffff]",
              label: "text-[#1b4176] text-base font-semibold font-montserrat",
            }}
            value={date}
            onChange={setDate}
            // onChange={(value) => console.log(dayjs('2019-01-25').format('YYYY-MM-DD') )}
          />

          {(date.start || date.end) && 
            <button
              onClick={() => setDate({start: null, end: null})}
              className="h-9 p-2.5 bg-slate-200 rounded-[7px] shadow justify-start items-start gap-2.5 inline-flex"
            >
              <div className="text-sky-900 text-[13px] font-semibold font-montserrat ">
                Réinitialiser
              </div>
            </button>
          }

          {/* <button
            onClick={handleExport}
            className={
              "px-5 py-3 group hover:bg-[#496791] rounded-[10px] justify-center items-center gap-2 flex " +
              "bg-slate-200"
            }
          >
            <div
              className={
                "group-hover:text-white text-start text-base font-semibold font-montserrat uppercase " +
                "text-sky-900"
              }
            >
              Exporter en excel
            </div>
          </button> */}
        </div>

        <div className="w-[95%] mb-8 ">
          <DataGrid
            rows={isLoading || isError ? [] : dataGetCession?.items}
            columns={columns}
            disableColumnSelector={true}
            hideFooter={true}
            autoHeight={true}
            rowSelection={false}
            slots={{
              loadingOverlay: LinearProgress,
              // noRowsOverlay: () => CustomNoRowsOverlay(noRow),
              // noResultsOverlay:() => CustomNoRowsOverlay(noRow)
            }}
            slotProps={{ pagination: { labelRowsPerPage: "Lignes par page" } }}
            // disableSelectionOnClick
            getRowId={(row) => row.id}
            getRowHeight={() => "auto"}
            loading={isLoading}
            // hideFooter={hidePagination}
            paginationMode="server"
            // paginationModel={hidePagination ? null : paginationInformation.pagination}
            rowCount={dataGetCession?.meta?.totalItems || 0}
            pageSizeOptions={[25, 50, 100]}
            // onPaginationModelChange={(params) => paginationInformation.setPagination(params)}
            sx={[
              {
                border: 0,
                marginTop: 4,
                backgroundColor: "transparent",
                "& .MuiDataGrid-cell:focus-within, & .MuiDataGrid-columnHeader:focus-within":
                  {
                    outline: "none",
                  },
                "& .MuiDataGrid-columnHeaders": {
                  borderWidth: 0,
                  // color: "rgb(120, 144, 156)",
                  // borderBottom: 0.5,
                  // borderColor: "#EEE",
                },
                "& .MuiDataGrid-cell": {
                  // borderRight: 0.5,
                  border: "none",
                  // borderBottom: 0.5,
                  px: 1,
                  py: 1,
                  fontSize: 13,
                  minHeight: "90px !important",
                  wordBreak: "break-word",
                },
                // "& .MuiDataGrid-footerContainer": {
                //   paddingRight: 8,
                //   backgroundColor: "transparent",
                // },
                "& .MuiDataGrid-columnSeparator": {
                  display: "none",
                },
                "& .MuiDataGrid-row": {
                  backgroundColor: "white",
                  borderBottom: 18,
                  borderBottomColor: "#f1f5f9",
                },
                "& .MuiDataGrid-container--top [role=row]": {
                  backgroundColor: "transparent",
                },
              },

              {
                "& .MuiDataGrid-columnHeaders, & .MuiDataGrid-columnHeader": {
                  // display: "none",
                  backgroundColor: "transparent !important",
                },
                "& .MuiDataGrid-virtualScroller": {
                  marginTop: "0 !important",
                },
              },
            ]}
            // onRowClick={onRowClick || null}
          />
        </div>

        <Pagination
          disableCursorAnimation
          showControls
          total={dataGetCession?.meta?.totalPages || 1}
          initialPage={page}
          className="gap-2 "
          radius="full"
          renderItem={renderItem}
          variant="light"
          onChange={(page) => setPage(page)}
        />
      </div>
      <Modal
        isOpen={isOpen}
        isDismissable={false}
        hideCloseButton={true}
        onOpenChange={onOpenChange}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalBody>
                <Spinner className=" my-4 " />
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
      <div className="w-full mt-32 px-4 text-center text-neutral-700 text-base font-medium font-montserrat ">
        Ministères de l’eau et des mines @ 2024. TOUS DROITS RÉSERVÉS.
      </div>
    </div>
  );
}
