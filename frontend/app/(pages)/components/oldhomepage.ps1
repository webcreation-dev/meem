      <main className="flex min-h-screen flex-col relative bg-white ">
        <div className="w-full h-[400px] md:h-[355px] gap-y-[25px] flex flex-col bg-primary justify-center items-center ">
          <div className=" relative w-[354px] h-[103px] ">
            <Image
              className=" object-contain object-center "
              src="/dbfd52939c98f7af7781941f83210b94.png"
              alt="Ministère de l'eau Logo"
              priority
              fill={true}
            />
          </div>
          <div className=" w-[80%] md:w-[600px] font-montserrat leading-[50px] text-center text-white text-[39px] font-bold">
            Bienvenue dans l’espace des e-services du MEEM
          </div>
        </div>
        <div className=" w-full pt-[108px] gap-y-[16px] flex flex-col justify-center items-center ">
          <div className="text-center text-neutral-950 text-[40px] font-semibold font-montserrat ">
            Accédez à l’espace de gestion
          </div>
          <div className="md:w-[396px] text-center text-neutral-400 text-base font-medium font-montserrat">
            Vous serez rediriger vers le portail des e-services pour une
            authentification
          </div>
          <Link
            href={PUBLIC_AUTH_URL}
            className=" h-[68px] mt-4 md:px-10 px-3 py-6 bg-sky-900 rounded-[10px] justify-center items-center gap-2 inline-flex"
          >
            <div className="text-white text-base font-semibold font-montserrat uppercase">
              identifiez-vous
            </div>
          </Link>
        </div>
        <div className="w-full mt-14 h-16 px-20 pt-6 pb-12 flex-col justify-center items-start gap-12 inline-flex">
          <div className="self-stretch text-center text-neutral-700 text-base font-medium font-montserrat ">
            Ministères de l’eau et des mines @ 2024. TOUS DROITS RÉSERVÉS.
          </div>
        </div>
      </main>