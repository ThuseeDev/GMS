# See https://aka.ms/customizecontainer to learn how to customize your debug container and how Visual Studio uses this Dockerfile to build your images for faster debugging.

# This stage is used when running from VS in fast mode (Default for Debug configuration)
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
USER app
WORKDIR /app
EXPOSE 8080
EXPOSE 8081

# This stage is used to build the service project
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
ARG BUILD_CONFIGURATION=Release
WORKDIR /src
COPY ["GMS.Reconciliation.Api/GMS.Reconciliation.Api.csproj", "GMS.Reconciliation.Api/"]
COPY ["GMS.Reconciliation.Application/GMS.Reconciliation.Application.csproj", "GMS.Reconciliation.Application/"]
COPY ["GMS.Reconciliation.Domain/GMS.Reconciliation.Domain.csproj", "GMS.Reconciliation.Domain/"]
COPY ["GMS.Reconciliation.Persistence.Audit/GMS.Reconciliation.Persistence.Audit.csproj", "GMS.Reconciliation.Persistence.Audit/"]
COPY ["GMS.Reconciliation.Persistence/GMS.Reconciliation.Persistence.csproj", "GMS.Reconciliation.Persistence/"]
COPY ["GMS.Reconciliation.Services/GMS.Reconciliation.Services.csproj", "GMS.Reconciliation.Services/"]
RUN dotnet restore "./GMS.Reconciliation.Api/GMS.Reconciliation.Api.csproj"
COPY . .
WORKDIR "/src/GMS.Reconciliation.Api"
RUN dotnet build "./GMS.Reconciliation.Api.csproj" -c $BUILD_CONFIGURATION -o /app/build

# This stage is used to publish the service project to be copied to the final stage
FROM build AS publish
ARG BUILD_CONFIGURATION=Release
RUN dotnet publish "./GMS.Reconciliation.Api.csproj" -c $BUILD_CONFIGURATION -o /app/publish /p:UseAppHost=false

# This stage is used in production or when running from VS in regular mode (Default when not using the Debug configuration)
FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "GMS.Reconciliation.Api.dll"]