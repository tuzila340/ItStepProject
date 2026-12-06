FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

COPY backend/backend/backend.csproj backend/backend/
RUN dotnet restore backend/backend/backend.csproj

COPY backend/backend/ backend/backend/
RUN dotnet publish backend/backend/backend.csproj \
    -c Release \
    -o /app/publish \
    --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS runtime
WORKDIR /app

ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

COPY backend/backend/backend.csproj backend/backend/
RUN dotnet restore backend/backend/backend.csproj

COPY backend/backend/ backend/backend/
RUN dotnet publish backend/backend/backend.csproj \
    -c Release \
    -o /app/publish \
    /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:9.0
WORKDIR /app

COPY --from=build /app/publish .
ENV ASPNETCORE_HTTP_PORTS=10000
EXPOSE 10000

ENTRYPOINT ["dotnet", "backend.dll"]
COPY --from=build /app/publish .

ENTRYPOINT ["dotnet", "backend.dll"]
